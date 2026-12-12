<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { useClickOutside } from '../../composables/useClickOutside'
import type { QCPlacement } from '../../utils/types'

defineOptions({ name: 'QCPopover' })

const props = withDefaults(
  defineProps<{
    title?: string
    content?: string
    placement?: QCPlacement
    trigger?: 'click' | 'hover'
    width?: string | number
    modelValue?: boolean
    disabled?: boolean
  }>(),
  {
    placement: 'bottom',
    trigger: 'click',
    width: '240px',
    modelValue: undefined,
    disabled: false,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', visible: boolean): void
  (e: 'visible-change', visible: boolean): void
}>()

const rootRef = ref<HTMLElement | null>(null)
const internalVisible = ref(false)
let hoverTimer: ReturnType<typeof setTimeout> | null = null

const isControlled = computed(() => props.modelValue !== undefined)
const isVisible = computed(() => (isControlled.value ? Boolean(props.modelValue) : internalVisible.value))

function setVisible(next: boolean) {
  if (props.disabled && next) return
  if (!isControlled.value) internalVisible.value = next
  emit('update:modelValue', next)
  emit('visible-change', next)
}

useClickOutside(rootRef, () => {
  if (isVisible.value) setVisible(false)
})

function handleClick() {
  if (props.trigger !== 'click' || props.disabled) return
  setVisible(!isVisible.value)
}

function handleMouseEnter() {
  if (props.trigger !== 'hover' || props.disabled) return
  if (hoverTimer) clearTimeout(hoverTimer)
  setVisible(true)
}

function handleMouseLeave() {
  if (props.trigger !== 'hover') return
  hoverTimer = setTimeout(() => setVisible(false), 120)
}

const panelStyle = computed(() => ({
  width: typeof props.width === 'number' ? `${props.width}px` : props.width,
}))

onBeforeUnmount(() => {
  if (hoverTimer) clearTimeout(hoverTimer)
})
</script>

<template>
  <div
    ref="rootRef"
    class="qc-popover-wrap"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <div class="qc-popover__trigger" @click="handleClick">
      <slot />
    </div>

    <div
      v-if="isVisible && !disabled"
      role="dialog"
      class="qc-popover"
      :class="`qc-popover--${placement}`"
      :style="panelStyle"
    >
      <div v-if="title || $slots.title" class="qc-popover__title">
        <slot name="title">{{ title }}</slot>
      </div>
      <div class="qc-popover__content">
        <slot name="content">{{ content }}</slot>
      </div>
    </div>
  </div>
</template>

<style>
.qc-popover-wrap {
  position: relative;
  display: inline-block;
  font-family: var(--qc-font-sans);
}

.qc-popover__trigger {
  display: inline-flex;
  align-items: center;
}

.qc-popover {
  position: absolute;
  z-index: var(--qc-z-dropdown);
  padding: 12px 14px;
  background-color: var(--qc-bg-elevated);
  border: 1px solid var(--qc-border);
  border-radius: var(--qc-radius-md);
  box-shadow: var(--qc-shadow-md);
  color: var(--qc-text);
  animation: qc-fade-in 120ms ease-out;
}

.qc-popover--bottom {
  top: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
}
.qc-popover--top {
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
}
.qc-popover--left {
  right: calc(100% + 8px);
  top: 50%;
  transform: translateY(-50%);
}
.qc-popover--right {
  left: calc(100% + 8px);
  top: 50%;
  transform: translateY(-50%);
}

.qc-popover__title {
  font-size: var(--qc-text-sm);
  font-weight: 600;
  color: var(--qc-text);
  margin-bottom: 4px;
}

.qc-popover__content {
  font-size: var(--qc-text-xs);
  color: var(--qc-text-secondary);
  line-height: 1.5;
}
</style>
