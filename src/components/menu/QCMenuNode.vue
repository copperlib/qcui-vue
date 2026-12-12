<script setup lang="ts">
import { computed } from 'vue'
import QCIcon from '../icon/QCIcon.vue'
import type { QCMenuItem, QCMenuKey } from './types'

defineOptions({ name: 'QCMenuNode' })

const props = withDefaults(
  defineProps<{
    item: QCMenuItem
    depth?: number
    activeKey?: QCMenuKey
    expandedKeys: QCMenuKey[]
    mode: 'vertical' | 'horizontal'
    collapsed: boolean
    indent: number
  }>(),
  {
    depth: 0,
  },
)

const emit = defineEmits<{
  (e: 'select', item: QCMenuItem): void
  (e: 'toggle', item: QCMenuItem): void
}>()

const hasChildren = computed(() => Boolean(props.item.children && props.item.children.length > 0))
const isExpanded = computed(() => props.expandedKeys.includes(props.item.key))
const isActive = computed(() => props.activeKey === props.item.key)

function containsActive(node: QCMenuItem): boolean {
  if (node.key === props.activeKey) return true
  if (!node.children) return false
  return node.children.some((c) => containsActive(c))
}

const isChildActive = computed(
  () => hasChildren.value && !isActive.value && containsActive(props.item),
)

const itemStyle = computed(() => {
  if (props.mode === 'horizontal' || props.collapsed) return undefined
  return { paddingLeft: `${12 + props.depth * props.indent}px` }
})

function handleClick() {
  if (props.item.disabled) return
  if (hasChildren.value) {
    emit('toggle', props.item)
  } else {
    emit('select', props.item)
  }
}
</script>

<template>
  <li
    class="qc-menu-node"
    :class="{
      'is-group': item.group,
      'is-submenu': hasChildren && !item.group,
      'is-expanded': isExpanded,
    }"
    role="none"
  >
    <template v-if="item.group">
      <div v-if="!collapsed" class="qc-menu__group-title">{{ item.label }}</div>
      <ul v-if="hasChildren" class="qc-menu__sublist" role="group">
        <QCMenuNode
          v-for="child in item.children"
          :key="String(child.key)"
          :item="child"
          :depth="depth"
          :active-key="activeKey"
          :expanded-keys="expandedKeys"
          :mode="mode"
          :collapsed="collapsed"
          :indent="indent"
          @select="emit('select', $event)"
          @toggle="emit('toggle', $event)"
        />
      </ul>
    </template>

    <template v-else>
      <button
        type="button"
        role="menuitem"
        :aria-current="isActive ? 'page' : undefined"
        :aria-expanded="hasChildren ? isExpanded : undefined"
        :aria-disabled="item.disabled || undefined"
        :disabled="item.disabled"
        :title="collapsed ? item.label : undefined"
        class="qc-menu__item"
        :class="{
          'is-active': isActive,
          'is-child-active': isChildActive,
          'is-disabled': item.disabled,
        }"
        :style="itemStyle"
        @click="handleClick"
      >
        <QCIcon v-if="item.icon" :name="item.icon" :size="16" class="qc-menu__icon" />
        <span v-if="!collapsed" class="qc-menu__label">{{ item.label }}</span>
        <span
          v-if="!collapsed && item.badge !== undefined && item.badge !== ''"
          class="qc-menu__badge"
        >
          {{ item.badge }}
        </span>
        <QCIcon
          v-if="hasChildren && !collapsed"
          name="chevron-right"
          :size="14"
          class="qc-menu__arrow"
        />
      </button>

      <ul
        v-if="hasChildren && isExpanded && !collapsed"
        class="qc-menu__sublist"
        :class="{ 'is-popup': mode === 'horizontal' }"
        role="menu"
      >
        <QCMenuNode
          v-for="child in item.children"
          :key="String(child.key)"
          :item="child"
          :depth="depth + 1"
          :active-key="activeKey"
          :expanded-keys="expandedKeys"
          :mode="mode"
          :collapsed="collapsed"
          :indent="indent"
          @select="emit('select', $event)"
          @toggle="emit('toggle', $event)"
        />
      </ul>
    </template>
  </li>
</template>
