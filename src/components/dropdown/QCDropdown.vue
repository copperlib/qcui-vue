<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { useClickOutside } from '../../composables/useClickOutside'
import type { QCDropdownItem } from './types'

defineOptions({ name: 'QCDropdown' })

const props = withDefaults(
  defineProps<{
    items?: QCDropdownItem[]
    trigger?: 'click' | 'hover'
    placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'
    disabled?: boolean
  }>(),
  {
    items: () => [],
    trigger: 'click',
    placement: 'bottom-start',
    disabled: false,
  },
)

const emit = defineEmits<{
  (e: 'select', key: string | number, item: QCDropdownItem): void
  (e: 'visible-change', visible: boolean): void
}>()

const rootRef = ref<HTMLElement | null>(null)
const isOpen = ref(false)
let hoverTimer: ReturnType<typeof setTimeout> | null = null

function setOpen(next: boolean) {
  if (props.disabled && next) return
  if (isOpen.value === next) return
  isOpen.value = next
  emit('visible-change', next)
}

useClickOutside(rootRef, () => {
  if (isOpen.value) setOpen(false)
})

function handleTriggerClick() {
  if (props.trigger !== 'click' || props.disabled) return
  setOpen(!isOpen.value)
}

function handleMouseEnter() {
  if (props.trigger !== 'hover' || props.disabled) return
  if (hoverTimer) clearTimeout(hoverTimer)
  setOpen(true)
}

function handleMouseLeave() {
  if (props.trigger !== 'hover') return
  hoverTimer = setTimeout(() => setOpen(false), 120)
}

function handleSelect(item: QCDropdownItem) {
  if (item.disabled) return
  emit('select', item.key, item)
  setOpen(false)
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isOpen.value) {
    setOpen(false)
  }
}

onBeforeUnmount(() => {
  if (hoverTimer) clearTimeout(hoverTimer)
})
</script>

<template>
  <div
    ref="rootRef"
    class="qc-dropdown"
    :class="{ 'is-disabled': disabled }"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
    @keydown="handleKeydown"
  >
    <div class="qc-dropdown__trigger" @click="handleTriggerClick">
      <slot />
    </div>

    <div
      v-if="isOpen"
      role="menu"
      class="qc-dropdown__menu"
      :class="`qc-dropdown--${placement}`"
    >
      <slot name="menu">
        <template v-for="item in items" :key="String(item.key)">
          <div v-if="item.divided" class="qc-dropdown__divider" />
          <button
            type="button"
            role="menuitem"
            class="qc-dropdown__item"
            :class="{ 'is-disabled': item.disabled, 'is-danger': item.danger }"
            :disabled="item.disabled"
            @click="handleSelect(item)"
          >
            {{ item.label }}
          </button>
        </template>
      </slot>
    </div>
  </div>
</template>

<style>
.qc-dropdown {
  position: relative;
  display: inline-block;
  font-family: var(--qc-font-sans);
}

.qc-dropdown__trigger {
  display: inline-flex;
  align-items: center;
}

.qc-dropdown__menu {
  position: absolute;
  min-width: 160px;
  padding: 4px;
  z-index: var(--qc-z-dropdown);
  background-color: var(--qc-bg-elevated);
  border: 1px solid var(--qc-border);
  border-radius: var(--qc-radius-md);
  box-shadow: var(--qc-shadow-md);
  animation: qc-fade-in 120ms ease-out;
}

.qc-dropdown--bottom-start {
  top: calc(100% + 4px);
  left: 0;
}
.qc-dropdown--bottom-end {
  top: calc(100% + 4px);
  right: 0;
}
.qc-dropdown--top-start {
  bottom: calc(100% + 4px);
  left: 0;
}
.qc-dropdown--top-end {
  bottom: calc(100% + 4px);
  right: 0;
}

.qc-dropdown__item {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 7px 10px;
  border: none;
  border-radius: var(--qc-radius-sm);
  background: transparent;
  color: var(--qc-text);
  font-family: inherit;
  font-size: var(--qc-text-sm);
  text-align: left;
  cursor: pointer;
  transition: background-color var(--qc-transition-fast), color var(--qc-transition-fast);
}

.qc-dropdown__item:hover:not(:disabled) {
  background-color: var(--qc-bg-muted);
}

.qc-dropdown__item.is-danger {
  color: var(--qc-danger);
}

.qc-dropdown__item.is-danger:hover:not(:disabled) {
  background-color: var(--qc-danger-soft);
}

.qc-dropdown__item.is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.qc-dropdown__divider {
  height: 1px;
  margin: 4px 0;
  background-color: var(--qc-border);
}
</style>
