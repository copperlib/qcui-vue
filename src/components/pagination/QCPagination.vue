<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLocale } from '../../locale'
import type { QCSize } from '../../utils/types'
import QCIcon from '../icon/QCIcon.vue'

defineOptions({ name: 'QCPagination' })

type PageToken = number | 'ellipsis-left' | 'ellipsis-right'

const props = withDefaults(
  defineProps<{
    modelValue?: number
    total: number
    pageSize?: number
    pageSizes?: number[]
    showSizeChanger?: boolean
    showTotal?: boolean
    showQuickJumper?: boolean
    simple?: boolean
    disabled?: boolean
    size?: QCSize
    siblingCount?: number
  }>(),
  {
    modelValue: 1,
    pageSize: 10,
    pageSizes: () => [10, 20, 50, 100],
    showSizeChanger: false,
    showTotal: false,
    showQuickJumper: false,
    simple: false,
    disabled: false,
    size: 'md',
    siblingCount: 1,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', page: number): void
  (e: 'update:pageSize', size: number): void
  (e: 'change', page: number, pageSize: number): void
}>()

const { t } = useLocale()
const jumperText = ref('')

const totalPages = computed(() => Math.max(1, Math.ceil(props.total / Math.max(1, props.pageSize))))
const currentPage = computed(() => Math.min(totalPages.value, Math.max(1, props.modelValue)))

const pageItems = computed<PageToken[]>(() => {
  const totalP = totalPages.value
  const current = currentPage.value
  const siblings = props.siblingCount
  const maxVisible = siblings * 2 + 5

  if (totalP <= maxVisible) {
    return Array.from({ length: totalP }, (_, i) => i + 1)
  }

  const leftSibling = Math.max(2, current - siblings)
  const rightSibling = Math.min(totalP - 1, current + siblings)

  const showLeftEllipsis = leftSibling > 2
  const showRightEllipsis = rightSibling < totalP - 1

  const result: PageToken[] = [1]
  if (showLeftEllipsis) {
    result.push('ellipsis-left')
  } else {
    for (let i = 2; i < leftSibling; i += 1) result.push(i)
  }

  for (let i = leftSibling; i <= rightSibling; i += 1) {
    result.push(i)
  }

  if (showRightEllipsis) {
    result.push('ellipsis-right')
  } else {
    for (let i = rightSibling + 1; i < totalP; i += 1) result.push(i)
  }

  result.push(totalP)
  return result
})

function goToPage(page: number) {
  if (props.disabled) return
  const clamped = Math.min(totalPages.value, Math.max(1, page))
  if (clamped === currentPage.value) return
  emit('update:modelValue', clamped)
  emit('change', clamped, props.pageSize)
}

function handleSizeChange(event: Event) {
  if (props.disabled) return
  const nextSize = Number((event.target as HTMLSelectElement).value)
  const nextTotalPages = Math.max(1, Math.ceil(props.total / Math.max(1, nextSize)))
  const nextPage = Math.min(currentPage.value, nextTotalPages)
  emit('update:pageSize', nextSize)
  if (nextPage !== currentPage.value) {
    emit('update:modelValue', nextPage)
  }
  emit('change', nextPage, nextSize)
}

function handleJump() {
  const parsed = parseInt(jumperText.value, 10)
  jumperText.value = ''
  if (!Number.isNaN(parsed)) {
    goToPage(parsed)
  }
}
</script>

<template>
  <nav
    :aria-label="t('pagination.ariaLabel')"
    class="qc-pagination"
    :class="[`qc-pagination--${size}`, { 'is-disabled': disabled }]"
  >
    <span v-if="showTotal" class="qc-pagination__total">{{ t('pagination.total', { total }) }}</span>

    <button
      type="button"
      class="qc-pagination__btn"
      :disabled="disabled || currentPage <= 1"
      :aria-label="t('pagination.prev')"
      @click="goToPage(currentPage - 1)"
    >
      <QCIcon name="chevron-left" :size="14" />
    </button>

    <template v-if="simple">
      <span class="qc-pagination__simple">{{ currentPage }} / {{ totalPages }}</span>
    </template>
    <template v-else>
      <template v-for="(item, idx) in pageItems" :key="`${item}-${idx}`">
        <span
          v-if="item === 'ellipsis-left' || item === 'ellipsis-right'"
          class="qc-pagination__ellipsis"
        >
          <QCIcon name="more-horizontal" :size="14" />
        </span>
        <button
          v-else
          type="button"
          class="qc-pagination__btn"
          :class="{ 'is-active': item === currentPage }"
          :aria-current="item === currentPage ? 'page' : undefined"
          :disabled="disabled"
          @click="goToPage(item)"
        >
          {{ item }}
        </button>
      </template>
    </template>

    <button
      type="button"
      class="qc-pagination__btn"
      :disabled="disabled || currentPage >= totalPages"
      :aria-label="t('pagination.next')"
      @click="goToPage(currentPage + 1)"
    >
      <QCIcon name="chevron-right" :size="14" />
    </button>

    <select
      v-if="showSizeChanger"
      class="qc-pagination__size-select"
      :value="pageSize"
      :disabled="disabled"
      :aria-label="t('pagination.pageSize')"
      @change="handleSizeChange"
    >
      <option v-for="s in pageSizes" :key="s" :value="s">
        {{ t('pagination.itemsPerPage', { size: s }) }}
      </option>
    </select>

    <label v-if="showQuickJumper" class="qc-pagination__jumper">
      <span>{{ t('pagination.jumpTo') }}</span>
      <input
        v-model="jumperText"
        type="text"
        inputmode="numeric"
        class="qc-pagination__jumper-input"
        :disabled="disabled"
        @keydown.enter.prevent="handleJump"
      />
    </label>
  </nav>
</template>

<style>
.qc-pagination {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-family: var(--qc-font-sans);
  font-size: var(--qc-text-sm);
  color: var(--qc-text);
}

.qc-pagination__total {
  color: var(--qc-text-muted);
  margin-right: 4px;
  font-size: var(--qc-text-xs);
}

.qc-pagination__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 32px;
  height: 32px;
  padding: 0 8px;
  border: 1px solid var(--qc-border);
  border-radius: var(--qc-radius-md);
  background-color: var(--qc-bg);
  color: var(--qc-text);
  font-family: inherit;
  font-size: inherit;
  cursor: pointer;
  font-variant-numeric: tabular-nums;
  transition:
    border-color var(--qc-transition-fast),
    color var(--qc-transition-fast),
    background-color var(--qc-transition-fast);
}

.qc-pagination--sm .qc-pagination__btn {
  min-width: 26px;
  height: 26px;
  font-size: var(--qc-text-xs);
}

.qc-pagination--lg .qc-pagination__btn {
  min-width: 38px;
  height: 38px;
  font-size: var(--qc-text-md);
}

.qc-pagination__btn:hover:not(:disabled):not(.is-active) {
  border-color: var(--qc-primary);
  color: var(--qc-primary);
}

.qc-pagination__btn.is-active {
  background-color: var(--qc-primary);
  border-color: var(--qc-primary);
  color: var(--qc-text-inverse);
  font-weight: 600;
}

.qc-pagination__btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.qc-pagination__ellipsis {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  color: var(--qc-text-muted);
}

.qc-pagination__simple {
  padding: 0 8px;
  color: var(--qc-text-secondary);
  font-variant-numeric: tabular-nums;
}

.qc-pagination__size-select,
.qc-pagination__jumper-input {
  height: 32px;
  padding: 0 8px;
  border: 1px solid var(--qc-border);
  border-radius: var(--qc-radius-md);
  background-color: var(--qc-bg);
  color: var(--qc-text);
  font-family: inherit;
  font-size: var(--qc-text-xs);
}

.qc-pagination__jumper {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--qc-text-xs);
  color: var(--qc-text-muted);
}

.qc-pagination__jumper-input {
  width: 48px;
  text-align: center;
}
</style>
