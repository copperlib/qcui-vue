<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLocale } from '../../locale'
import QCCheckbox from '../checkbox/QCCheckbox.vue'
import QCEmpty from '../empty/QCEmpty.vue'
import QCIcon from '../icon/QCIcon.vue'
import type { QCSortChangePayload, QCSortOrder, QCTableColumn } from './types'

defineOptions({ name: 'QCTable' })

const props = withDefaults(
  defineProps<{
    columns: QCTableColumn[]
    data: Record<string, unknown>[]
    rowKey?: string | ((row: Record<string, unknown>, index: number) => string | number)
    striped?: boolean
    bordered?: boolean
    hoverable?: boolean
    compact?: boolean
    loading?: boolean
    selectable?: boolean
    selectedKeys?: Array<string | number>
    emptyText?: string
  }>(),
  {
    rowKey: 'id',
    striped: false,
    bordered: false,
    hoverable: true,
    compact: false,
    loading: false,
    selectable: false,
    selectedKeys: () => [],
  },
)

const { t } = useLocale()
const resolvedEmptyText = computed(() =>
  props.emptyText !== undefined ? props.emptyText : t('table.emptyText'),
)

const emit = defineEmits<{
  (e: 'sort-change', payload: QCSortChangePayload): void
  (e: 'update:selectedKeys', keys: Array<string | number>): void
  (e: 'row-click', row: Record<string, unknown>, index: number): void
}>()

const sortKey = ref<string>('')
const sortOrder = ref<QCSortOrder>('none')

function getRowKey(row: Record<string, unknown>, index: number): string | number {
  if (typeof props.rowKey === 'function') return props.rowKey(row, index)
  const val = row[props.rowKey]
  if (typeof val === 'string' || typeof val === 'number') return val
  return index
}

const sortedData = computed(() => {
  if (!sortKey.value || sortOrder.value === 'none') return props.data
  const key = sortKey.value
  const dir = sortOrder.value === 'asc' ? 1 : -1
  return [...props.data].sort((a, b) => {
    const va = a[key]
    const vb = b[key]
    if (va === vb) return 0
    if (va === undefined || va === null) return 1
    if (vb === undefined || vb === null) return -1
    if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir
    return String(va).localeCompare(String(vb)) * dir
  })
})

const allRowKeys = computed(() => sortedData.value.map((row, idx) => getRowKey(row, idx)))

const allSelected = computed(
  () =>
    allRowKeys.value.length > 0 &&
    allRowKeys.value.every((k) => props.selectedKeys.includes(k)),
)

const isIndeterminate = computed(() => {
  if (allRowKeys.value.length === 0) return false
  const selectedInView = allRowKeys.value.filter((k) => props.selectedKeys.includes(k)).length
  return selectedInView > 0 && selectedInView < allRowKeys.value.length
})

function toggleSort(col: QCTableColumn) {
  if (!col.sortable) return
  if (sortKey.value !== col.key) {
    sortKey.value = col.key
    sortOrder.value = 'asc'
  } else if (sortOrder.value === 'asc') {
    sortOrder.value = 'desc'
  } else if (sortOrder.value === 'desc') {
    sortOrder.value = 'none'
    sortKey.value = ''
  } else {
    sortOrder.value = 'asc'
  }
  emit('sort-change', { key: col.key, order: sortOrder.value })
}

function toggleSelectAll(checked: boolean) {
  if (checked) {
    const merged = Array.from(new Set([...props.selectedKeys, ...allRowKeys.value]))
    emit('update:selectedKeys', merged)
  } else {
    const remaining = props.selectedKeys.filter((k) => !allRowKeys.value.includes(k))
    emit('update:selectedKeys', remaining)
  }
}

function toggleRow(key: string | number, checked: boolean) {
  const next = [...props.selectedKeys]
  const idx = next.indexOf(key)
  if (checked && idx < 0) next.push(key)
  if (!checked && idx >= 0) next.splice(idx, 1)
  emit('update:selectedKeys', next)
}
</script>

<template>
  <div
    class="qc-table-wrap"
    :class="{
      'is-bordered': bordered,
      'is-striped': striped,
      'is-hoverable': hoverable,
      'is-compact': compact,
    }"
  >
    <div v-if="loading" class="qc-table__loading" aria-live="polite">
      <QCIcon name="loader" :size="20" spin />
    </div>

    <table class="qc-table">
      <thead class="qc-table__head">
        <tr>
          <th v-if="selectable" class="qc-table__th qc-table__th--check">
            <QCCheckbox
              :model-value="allSelected"
              :indeterminate="isIndeterminate"
              @update:model-value="toggleSelectAll"
            />
          </th>
          <th
            v-for="col in columns"
            :key="col.key"
            class="qc-table__th"
            :class="[`qc-table--align-${col.align ?? 'left'}`, { 'is-sortable': col.sortable }]"
            :style="{ width: col.width }"
            @click="toggleSort(col)"
          >
            <div class="qc-table__th-inner">
              <slot :name="`header-${col.key}`" :column="col">
                <span>{{ col.title }}</span>
              </slot>
              <span v-if="col.sortable" class="qc-table__sort">
                <QCIcon
                  name="arrow-up"
                  :size="12"
                  :class="{ 'is-active': sortKey === col.key && sortOrder === 'asc' }"
                />
                <QCIcon
                  name="arrow-down"
                  :size="12"
                  :class="{ 'is-active': sortKey === col.key && sortOrder === 'desc' }"
                />
              </span>
            </div>
          </th>
        </tr>
      </thead>

      <tbody class="qc-table__body">
        <tr v-if="sortedData.length === 0">
          <td :colspan="columns.length + (selectable ? 1 : 0)" class="qc-table__empty-cell">
            <slot name="empty">
              <QCEmpty size="sm" :title="resolvedEmptyText" />
            </slot>
          </td>
        </tr>
        <tr
          v-for="(row, rowIndex) in sortedData"
          v-else
          :key="String(getRowKey(row, rowIndex))"
          class="qc-table__row"
          :class="{ 'is-selected': selectedKeys.includes(getRowKey(row, rowIndex)) }"
          @click="emit('row-click', row, rowIndex)"
        >
          <td v-if="selectable" class="qc-table__td qc-table__td--check" @click.stop>
            <QCCheckbox
              :model-value="selectedKeys.includes(getRowKey(row, rowIndex))"
              @update:model-value="(val) => toggleRow(getRowKey(row, rowIndex), val)"
            />
          </td>
          <td
            v-for="col in columns"
            :key="col.key"
            class="qc-table__td"
            :class="`qc-table--align-${col.align ?? 'left'}`"
          >
            <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]" :index="rowIndex">
              {{ row[col.key] }}
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style>
.qc-table-wrap {
  position: relative;
  width: 100%;
  overflow-x: auto;
  background-color: var(--qc-bg);
  border: 1px solid var(--qc-border);
  border-radius: var(--qc-radius-lg);
  font-family: var(--qc-font-sans);
}

.qc-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: var(--qc-text-sm);
  color: var(--qc-text);
}

.qc-table__th {
  background-color: var(--qc-bg-subtle);
  color: var(--qc-text-secondary);
  font-weight: 600;
  font-size: var(--qc-text-xs);
  text-transform: uppercase;
  letter-spacing: 0.03em;
  padding: 10px 14px;
  border-bottom: 1px solid var(--qc-border);
  white-space: nowrap;
}

.qc-table__th.is-sortable {
  cursor: pointer;
  user-select: none;
}

.qc-table__th.is-sortable:hover {
  color: var(--qc-text);
}

.qc-table__th-inner {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.qc-table__sort {
  display: inline-flex;
  align-items: center;
  color: var(--qc-text-muted);
  opacity: 0.5;
}

.qc-table__sort .is-active {
  color: var(--qc-primary);
  opacity: 1;
}

.qc-table__td {
  padding: 10px 14px;
  border-bottom: 1px solid var(--qc-border);
  color: var(--qc-text);
}

.qc-table__row:last-child .qc-table__td {
  border-bottom: none;
}

.qc-table-wrap.is-compact .qc-table__th,
.qc-table-wrap.is-compact .qc-table__td {
  padding: 6px 10px;
}

.qc-table-wrap.is-bordered .qc-table__th,
.qc-table-wrap.is-bordered .qc-table__td {
  border-right: 1px solid var(--qc-border);
}

.qc-table-wrap.is-bordered .qc-table__th:last-child,
.qc-table-wrap.is-bordered .qc-table__td:last-child {
  border-right: none;
}

.qc-table-wrap.is-striped .qc-table__row:nth-child(even) {
  background-color: var(--qc-bg-subtle);
}

.qc-table-wrap.is-hoverable .qc-table__row:hover {
  background-color: var(--qc-primary-soft);
}

.qc-table__row.is-selected {
  background-color: var(--qc-primary-soft);
}

.qc-table__th--check,
.qc-table__td--check {
  width: 40px;
  text-align: center;
}

.qc-table--align-left {
  text-align: left;
}
.qc-table--align-center {
  text-align: center;
}
.qc-table--align-right {
  text-align: right;
}

.qc-table__empty-cell {
  padding: 0;
}

.qc-table__loading {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(255, 255, 255, 0.7);
  color: var(--qc-primary);
}

:root[data-qc-theme='dark'] .qc-table__loading,
.qc-dark .qc-table__loading {
  background-color: rgba(15, 23, 42, 0.72);
}
</style>
