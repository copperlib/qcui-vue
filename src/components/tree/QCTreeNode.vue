<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '../../locale'
import QCCheckbox from '../checkbox/QCCheckbox.vue'
import QCIcon from '../icon/QCIcon.vue'
import type { QCTreeKey, QCTreeNodeData } from './types'

defineOptions({ name: 'QCTreeNode' })

const props = withDefaults(
  defineProps<{
    node: QCTreeNodeData
    depth?: number
    selectedKey?: QCTreeKey | null
    expandedKeys: QCTreeKey[]
    checkedKeys: QCTreeKey[]
    indeterminateKeys: QCTreeKey[]
    checkable: boolean
    selectable: boolean
    showLine: boolean
    indent: number
  }>(),
  {
    depth: 0,
  },
)

const emit = defineEmits<{
  (e: 'select', node: QCTreeNodeData): void
  (e: 'toggle', node: QCTreeNodeData): void
  (e: 'check', node: QCTreeNodeData, checked: boolean): void
}>()

defineSlots<{
  label?: (props: { node: QCTreeNodeData }) => unknown
  extra?: (props: { node: QCTreeNodeData }) => unknown
}>()

const { t } = useLocale()

const hasChildren = computed(() => Boolean(props.node.children && props.node.children.length > 0))
const isExpanded = computed(() => props.expandedKeys.includes(props.node.key))
const isSelected = computed(() => props.selectable && props.selectedKey === props.node.key)
const isChecked = computed(() => props.checkedKeys.includes(props.node.key))
const isIndeterminate = computed(() => props.indeterminateKeys.includes(props.node.key))

const rowStyle = computed(() => ({
  paddingLeft: `${4 + props.depth * props.indent}px`,
}))

function handleRowClick() {
  if (props.node.disabled) return
  if (props.selectable) {
    emit('select', props.node)
  } else if (hasChildren.value) {
    emit('toggle', props.node)
  }
}

function handleToggle() {
  if (!hasChildren.value) return
  emit('toggle', props.node)
}

function handleCheck(val: boolean) {
  if (props.node.disabled) return
  emit('check', props.node, val)
}
</script>

<template>
  <li
    role="treeitem"
    :aria-expanded="hasChildren ? isExpanded : undefined"
    :aria-selected="selectable ? isSelected : undefined"
    :aria-disabled="node.disabled || undefined"
    class="qc-tree-node"
    :class="{ 'is-expanded': isExpanded }"
  >
    <div
      class="qc-tree__row"
      :class="{
        'is-selected': isSelected,
        'is-disabled': node.disabled,
      }"
      :style="rowStyle"
      @click="handleRowClick"
    >
      <button
        v-if="hasChildren"
        type="button"
        class="qc-tree__expander"
        :aria-label="isExpanded ? t('tree.collapse') : t('tree.expand')"
        @click.stop="handleToggle"
      >
        <QCIcon name="chevron-right" :size="13" class="qc-tree__arrow" />
      </button>
      <span v-else class="qc-tree__expander-spacer" aria-hidden="true" />

      <span v-if="checkable" class="qc-tree__check" @click.stop>
        <QCCheckbox
          size="sm"
          :model-value="isChecked"
          :indeterminate="isIndeterminate"
          :disabled="node.disabled"
          @update:model-value="handleCheck"
        />
      </span>

      <QCIcon v-if="node.icon" :name="node.icon" :size="15" class="qc-tree__icon" />

      <span class="qc-tree__label">
        <slot name="label" :node="node">{{ node.label }}</slot>
      </span>

      <span v-if="node.tag || $slots.extra" class="qc-tree__extra">
        <slot name="extra" :node="node">
          <span class="qc-tree__tag">{{ node.tag }}</span>
        </slot>
      </span>
    </div>

    <ul
      v-if="hasChildren && isExpanded"
      role="group"
      class="qc-tree__children"
      :class="{ 'has-line': showLine }"
      :style="showLine ? { marginLeft: `${12 + depth * indent}px` } : undefined"
    >
      <QCTreeNode
        v-for="child in node.children"
        :key="String(child.key)"
        :node="child"
        :depth="showLine ? 0 : depth + 1"
        :selected-key="selectedKey"
        :expanded-keys="expandedKeys"
        :checked-keys="checkedKeys"
        :indeterminate-keys="indeterminateKeys"
        :checkable="checkable"
        :selectable="selectable"
        :show-line="showLine"
        :indent="indent"
        @select="emit('select', $event)"
        @toggle="emit('toggle', $event)"
        @check="(n, c) => emit('check', n, c)"
      >
        <template v-if="$slots.label" #label="slotProps">
          <slot name="label" v-bind="slotProps" />
        </template>
        <template v-if="$slots.extra" #extra="slotProps">
          <slot name="extra" v-bind="slotProps" />
        </template>
      </QCTreeNode>
    </ul>
  </li>
</template>
