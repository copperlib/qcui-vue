<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useClickOutside } from '../../composables/useClickOutside'
import { useLocale } from '../../locale'
import QCMenuNode from './QCMenuNode.vue'
import type { QCMenuItem, QCMenuKey } from './types'

defineOptions({ name: 'QCMenu' })

const props = withDefaults(
  defineProps<{
    items: QCMenuItem[]
    modelValue?: QCMenuKey
    expandedKeys?: QCMenuKey[]
    mode?: 'vertical' | 'horizontal'
    collapsed?: boolean
    accordion?: boolean
    defaultExpandAll?: boolean
    indent?: number
  }>(),
  {
    mode: 'vertical',
    collapsed: false,
    accordion: false,
    defaultExpandAll: false,
    indent: 16,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', key: QCMenuKey): void
  (e: 'update:expandedKeys', keys: QCMenuKey[]): void
  (e: 'select', key: QCMenuKey, item: QCMenuItem): void
  (e: 'toggle', key: QCMenuKey, expanded: boolean): void
}>()

const { t } = useLocale()
const rootRef = ref<HTMLElement | null>(null)

function collectExpandableKeys(list: QCMenuItem[]): QCMenuKey[] {
  const keys: QCMenuKey[] = []
  for (const item of list) {
    if (!item.group && item.children?.length) {
      keys.push(item.key)
      keys.push(...collectExpandableKeys(item.children))
    } else if (item.group && item.children?.length) {
      keys.push(...collectExpandableKeys(item.children))
    }
  }
  return keys
}

function findAncestorKeys(list: QCMenuItem[], target: QCMenuKey | undefined): QCMenuKey[] {
  if (target === undefined) return []
  for (const item of list) {
    if (item.key === target) return []
    if (item.children?.length) {
      const sub = findAncestorKeys(item.children, target)
      const containsTarget =
        item.children.some((c) => c.key === target) || sub.length > 0
      if (containsTarget) {
        return item.group ? sub : [item.key, ...sub]
      }
    }
  }
  return []
}

const internalExpanded = ref<QCMenuKey[]>(
  props.defaultExpandAll
    ? collectExpandableKeys(props.items)
    : findAncestorKeys(props.items, props.modelValue),
)

const isExpandedControlled = computed(() => props.expandedKeys !== undefined)
const resolvedExpandedKeys = computed(() =>
  isExpandedControlled.value ? (props.expandedKeys as QCMenuKey[]) : internalExpanded.value,
)

watch(
  () => props.modelValue,
  (val) => {
    if (isExpandedControlled.value || props.mode === 'horizontal') return
    const ancestors = findAncestorKeys(props.items, val)
    if (ancestors.length > 0) {
      const merged = Array.from(new Set([...internalExpanded.value, ...ancestors]))
      internalExpanded.value = merged
    }
  },
)

useClickOutside(rootRef, () => {
  if (props.mode === 'horizontal' && !isExpandedControlled.value && internalExpanded.value.length) {
    internalExpanded.value = []
  }
})

function handleSelect(item: QCMenuItem) {
  emit('update:modelValue', item.key)
  emit('select', item.key, item)
  if (props.mode === 'horizontal' && !isExpandedControlled.value) {
    internalExpanded.value = []
  }
}

function handleToggle(item: QCMenuItem) {
  const current = [...resolvedExpandedKeys.value]
  const idx = current.indexOf(item.key)
  const willExpand = idx < 0
  let next: QCMenuKey[]

  if (willExpand) {
    next = props.accordion ? [item.key] : [...current, item.key]
  } else {
    current.splice(idx, 1)
    next = current
  }

  if (!isExpandedControlled.value) {
    internalExpanded.value = next
  }
  emit('update:expandedKeys', next)
  emit('toggle', item.key, willExpand)
}
</script>

<template>
  <nav
    ref="rootRef"
    :aria-label="t('menu.ariaLabel')"
    class="qc-menu"
    :class="[`qc-menu--${mode}`, { 'is-collapsed': collapsed }]"
  >
    <ul class="qc-menu__list" role="menubar">
      <QCMenuNode
        v-for="item in items"
        :key="String(item.key)"
        :item="item"
        :depth="0"
        :active-key="modelValue"
        :expanded-keys="resolvedExpandedKeys"
        :mode="mode"
        :collapsed="collapsed"
        :indent="indent"
        @select="handleSelect"
        @toggle="handleToggle"
      />
    </ul>
  </nav>
</template>

<style>
.qc-menu {
  font-family: var(--qc-font-sans);
  color: var(--qc-text);
  width: 100%;
  user-select: none;
}

.qc-menu.is-collapsed {
  width: 52px;
}

.qc-menu__list,
.qc-menu__sublist {
  list-style: none;
  margin: 0;
  padding: 0;
}

.qc-menu__list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.qc-menu--horizontal .qc-menu__list {
  flex-direction: row;
  align-items: center;
  gap: 4px;
}

.qc-menu-node {
  position: relative;
}

.qc-menu__group-title {
  padding: 10px 12px 4px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--qc-text-muted);
}

.qc-menu__item {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  min-height: 34px;
  padding: 6px 12px;
  border: none;
  border-radius: var(--qc-radius-md);
  background: transparent;
  color: var(--qc-text-secondary);
  font-family: inherit;
  font-size: var(--qc-text-sm);
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition:
    background-color var(--qc-transition-fast),
    color var(--qc-transition-fast);
}

.qc-menu.is-collapsed .qc-menu__item {
  justify-content: center;
  padding: 8px;
}

.qc-menu__item:hover:not(:disabled) {
  background-color: var(--qc-bg-muted);
  color: var(--qc-text);
}

.qc-menu__item:focus-visible {
  outline: none;
  box-shadow: var(--qc-focus-ring);
}

.qc-menu__item.is-active {
  background-color: var(--qc-primary-soft);
  color: var(--qc-primary);
  font-weight: 600;
}

.qc-menu__item.is-child-active {
  color: var(--qc-primary);
}

.qc-menu__item.is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.qc-menu__icon {
  flex-shrink: 0;
}

.qc-menu__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.qc-menu__badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1px 6px;
  border-radius: var(--qc-radius-full);
  background-color: var(--qc-bg-muted);
  color: var(--qc-text-secondary);
  font-size: 11px;
  font-weight: 600;
  line-height: 1.4;
}

.qc-menu__item.is-active .qc-menu__badge {
  background-color: var(--qc-primary);
  color: #ffffff;
}

.qc-menu__arrow {
  color: var(--qc-text-muted);
  flex-shrink: 0;
  transition: transform var(--qc-transition-fast);
}

.qc-menu-node.is-expanded > .qc-menu__item .qc-menu__arrow {
  transform: rotate(90deg);
}

.qc-menu__sublist.is-popup {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  min-width: 180px;
  padding: 4px;
  z-index: var(--qc-z-dropdown);
  background-color: var(--qc-bg-elevated);
  border: 1px solid var(--qc-border);
  border-radius: var(--qc-radius-md);
  box-shadow: var(--qc-shadow-md);
}
</style>
