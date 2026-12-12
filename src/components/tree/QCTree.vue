<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLocale } from '../../locale'
import QCTreeNode from './QCTreeNode.vue'
import type { QCTreeKey, QCTreeNodeData } from './types'

defineOptions({ name: 'QCTree' })

const props = withDefaults(
  defineProps<{
    data: QCTreeNodeData[]
    modelValue?: QCTreeKey | null
    expandedKeys?: QCTreeKey[]
    checkedKeys?: QCTreeKey[]
    checkable?: boolean
    selectable?: boolean
    defaultExpandAll?: boolean
    filterText?: string
    showLine?: boolean
    indent?: number
    emptyText?: string
  }>(),
  {
    modelValue: null,
    checkable: false,
    selectable: true,
    defaultExpandAll: false,
    filterText: '',
    showLine: false,
    indent: 18,
  },
)

const { t } = useLocale()
const resolvedEmptyText = computed(() =>
  props.emptyText !== undefined ? props.emptyText : t('tree.emptyText'),
)

const emit = defineEmits<{
  (e: 'update:modelValue', key: QCTreeKey): void
  (e: 'update:expandedKeys', keys: QCTreeKey[]): void
  (e: 'update:checkedKeys', keys: QCTreeKey[]): void
  (e: 'select', key: QCTreeKey, node: QCTreeNodeData): void
  (e: 'toggle', key: QCTreeKey, expanded: boolean, node: QCTreeNodeData): void
  (e: 'check', keys: QCTreeKey[], node: QCTreeNodeData, checked: boolean): void
}>()

defineSlots<{
  label?: (props: { node: QCTreeNodeData }) => unknown
  extra?: (props: { node: QCTreeNodeData }) => unknown
}>()

function collectParentKeys(nodes: QCTreeNodeData[]): QCTreeKey[] {
  const keys: QCTreeKey[] = []
  for (const node of nodes) {
    if (node.children?.length) {
      keys.push(node.key)
      keys.push(...collectParentKeys(node.children))
    }
  }
  return keys
}

const internalExpanded = ref<QCTreeKey[]>(
  props.defaultExpandAll ? collectParentKeys(props.data) : [],
)
const internalChecked = ref<QCTreeKey[]>([])

const isExpandedControlled = computed(() => props.expandedKeys !== undefined)
const isCheckedControlled = computed(() => props.checkedKeys !== undefined)

const baseExpandedKeys = computed(() =>
  isExpandedControlled.value ? (props.expandedKeys as QCTreeKey[]) : internalExpanded.value,
)
const resolvedCheckedInput = computed(() =>
  isCheckedControlled.value ? (props.checkedKeys as QCTreeKey[]) : internalChecked.value,
)

function filterTree(
  nodes: QCTreeNodeData[],
  query: string,
  expandCollector: QCTreeKey[],
): QCTreeNodeData[] {
  const result: QCTreeNodeData[] = []
  for (const node of nodes) {
    const labelMatch = node.label.toLowerCase().includes(query)
    const filteredChildren = node.children
      ? filterTree(node.children, query, expandCollector)
      : []
    if (labelMatch || filteredChildren.length > 0) {
      if (filteredChildren.length > 0) {
        expandCollector.push(node.key)
      }
      result.push({
        ...node,
        children: filteredChildren.length > 0 ? filteredChildren : labelMatch ? node.children : undefined,
      })
    }
  }
  return result
}

const filteredResult = computed(() => {
  const q = props.filterText.trim().toLowerCase()
  if (!q) {
    return { nodes: props.data, expandedKeys: [] as QCTreeKey[] }
  }
  const expanded: QCTreeKey[] = []
  const nodes = filterTree(props.data, q, expanded)
  return { nodes, expandedKeys: expanded }
})

const visibleNodes = computed(() => filteredResult.value.nodes)

const resolvedExpandedKeys = computed(() => {
  if (props.filterText.trim()) {
    return Array.from(new Set([...baseExpandedKeys.value, ...filteredResult.value.expandedKeys]))
  }
  return baseExpandedKeys.value
})

function collectDescendantKeys(node: QCTreeNodeData, skipDisabled = true): QCTreeKey[] {
  const keys: QCTreeKey[] = []
  if (!skipDisabled || !node.disabled) {
    keys.push(node.key)
  }
  if (node.children) {
    for (const child of node.children) {
      keys.push(...collectDescendantKeys(child, skipDisabled))
    }
  }
  return keys
}

function computeCheckStates(nodes: QCTreeNodeData[], rawChecked: Set<QCTreeKey>) {
  const checked = new Set<QCTreeKey>()
  const indeterminate = new Set<QCTreeKey>()

  function walk(node: QCTreeNodeData): 'all' | 'partial' | 'none' {
    if (!node.children || node.children.length === 0) {
      if (rawChecked.has(node.key)) {
        checked.add(node.key)
        return 'all'
      }
      return 'none'
    }

    const childStates = node.children.map((c) => walk(c))
    const allChecked = childStates.every((s) => s === 'all')
    const noneChecked = childStates.every((s) => s === 'none')
    if (allChecked) {
      checked.add(node.key)
      return 'all'
    }
    if (!noneChecked || rawChecked.has(node.key)) {
      if (noneChecked && rawChecked.has(node.key)) {
        checked.add(node.key)
        return 'all'
      }
      indeterminate.add(node.key)
      return 'partial'
    }
    return 'none'
  }

  nodes.forEach((n) => walk(n))
  return {
    checkedKeys: Array.from(checked),
    indeterminateKeys: Array.from(indeterminate),
  }
}

const checkState = computed(() =>
  computeCheckStates(props.data, new Set(resolvedCheckedInput.value)),
)

function handleSelect(node: QCTreeNodeData) {
  emit('update:modelValue', node.key)
  emit('select', node.key, node)
}

function handleToggle(node: QCTreeNodeData) {
  const current = [...baseExpandedKeys.value]
  const idx = current.indexOf(node.key)
  const willExpand = idx < 0
  if (willExpand) current.push(node.key)
  else current.splice(idx, 1)

  if (!isExpandedControlled.value) {
    internalExpanded.value = current
  }
  emit('update:expandedKeys', current)
  emit('toggle', node.key, willExpand, node)
}

function handleCheck(node: QCTreeNodeData, nextChecked: boolean) {
  const affected = new Set(collectDescendantKeys(node, true))
  const working = new Set(checkState.value.checkedKeys)

  if (nextChecked) {
    affected.forEach((k) => working.add(k))
  } else {
    affected.forEach((k) => working.delete(k))
  }

  const normalized = computeCheckStates(props.data, working).checkedKeys
  if (!isCheckedControlled.value) {
    internalChecked.value = normalized
  }
  emit('update:checkedKeys', normalized)
  emit('check', normalized, node, nextChecked)
}
</script>

<template>
  <div class="qc-tree">
    <ul v-if="visibleNodes.length > 0" role="tree" class="qc-tree__list">
      <QCTreeNode
        v-for="node in visibleNodes"
        :key="String(node.key)"
        :node="node"
        :depth="0"
        :selected-key="modelValue"
        :expanded-keys="resolvedExpandedKeys"
        :checked-keys="checkState.checkedKeys"
        :indeterminate-keys="checkState.indeterminateKeys"
        :checkable="checkable"
        :selectable="selectable"
        :show-line="showLine"
        :indent="indent"
        @select="handleSelect"
        @toggle="handleToggle"
        @check="handleCheck"
      >
        <template v-if="$slots.label" #label="slotProps">
          <slot name="label" v-bind="slotProps" />
        </template>
        <template v-if="$slots.extra" #extra="slotProps">
          <slot name="extra" v-bind="slotProps" />
        </template>
      </QCTreeNode>
    </ul>
    <div v-else class="qc-tree__empty">{{ resolvedEmptyText }}</div>
  </div>
</template>

<style>
.qc-tree {
  font-family: var(--qc-font-sans);
  color: var(--qc-text);
  width: 100%;
  user-select: none;
}

.qc-tree__list,
.qc-tree__children {
  list-style: none;
  margin: 0;
  padding: 0;
}

.qc-tree__children.has-line {
  border-left: 1px solid var(--qc-border);
  padding-left: 6px;
}

.qc-tree__row {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 30px;
  padding: 3px 8px;
  border-radius: var(--qc-radius-sm);
  font-size: var(--qc-text-sm);
  color: var(--qc-text-secondary);
  cursor: pointer;
  transition:
    background-color var(--qc-transition-fast),
    color var(--qc-transition-fast);
}

.qc-tree__row:hover:not(.is-disabled) {
  background-color: var(--qc-bg-muted);
  color: var(--qc-text);
}

.qc-tree__row.is-selected {
  background-color: var(--qc-primary-soft);
  color: var(--qc-primary);
  font-weight: 500;
}

.qc-tree__row.is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.qc-tree__expander {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border: none;
  border-radius: var(--qc-radius-sm);
  background: transparent;
  color: var(--qc-text-muted);
  cursor: pointer;
  flex-shrink: 0;
}

.qc-tree__expander:hover {
  background-color: var(--qc-bg-muted);
  color: var(--qc-text);
}

.qc-tree__expander-spacer {
  width: 18px;
  flex-shrink: 0;
}

.qc-tree__arrow {
  transition: transform var(--qc-transition-fast);
}

.qc-tree-node.is-expanded > .qc-tree__row .qc-tree__arrow {
  transform: rotate(90deg);
}

.qc-tree__check {
  display: inline-flex;
  align-items: center;
}

.qc-tree__icon {
  flex-shrink: 0;
  color: var(--qc-text-muted);
}

.qc-tree__row.is-selected .qc-tree__icon {
  color: var(--qc-primary);
}

.qc-tree__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.qc-tree__extra {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

.qc-tree__tag {
  padding: 1px 6px;
  border-radius: var(--qc-radius-full);
  background-color: var(--qc-bg-muted);
  color: var(--qc-text-muted);
  font-size: 11px;
}

.qc-tree__empty {
  padding: 14px 8px;
  text-align: center;
  font-size: var(--qc-text-xs);
  color: var(--qc-text-muted);
}
</style>
