<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { useClickOutside } from '../../composables/useClickOutside'
import type { QCPlacement } from '../../utils/types'

defineOptions({ name: 'QCTooltip' })

const props = withDefaults(
  defineProps<{
    content?: string
    placement?: QCPlacement
    trigger?: 'hover' | 'click' | 'focus'
    delay?: number
    disabled?: boolean
  }>(),
  {
    placement: 'top',
    trigger: 'hover',
    delay: 80,
    disabled: false,
  },
)

const rootRef = ref<HTMLElement | null>(null)
const visible = ref(false)
let timer: ReturnType<typeof setTimeout> | null = null

function clearTimer() {
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
}

function show() {
  if (props.disabled) return
  clearTimer()
  if (props.delay > 0 && props.trigger === 'hover') {
    timer = setTimeout(() => {
      visible.value = true
    }, props.delay)
  } else {
    visible.value = true
  }
}

function hide() {
  clearTimer()
  visible.value = false
}

useClickOutside(rootRef, () => {
  if (props.trigger === 'click' && visible.value) {
    hide()
  }
})

function onClick() {
  if (props.trigger !== 'click' || props.disabled) return
  visible.value = !visible.value
}

onBeforeUnmount(clearTimer)
</script>

<template>
  <span
    ref="rootRef"
    class="qc-tooltip-wrap"
    @mouseenter="trigger === 'hover' && show()"
    @mouseleave="trigger === 'hover' && hide()"
    @focusin="trigger === 'focus' && show()"
    @focusout="trigger === 'focus' && hide()"
    @click="onClick"
  >
    <slot />
    <span
      v-if="visible && !disabled && (content || $slots.content)"
      role="tooltip"
      class="qc-tooltip"
      :class="`qc-tooltip--${placement}`"
    >
      <slot name="content">{{ content }}</slot>
    </span>
  </span>
</template>

<style>
.qc-tooltip-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.qc-tooltip {
  position: absolute;
  z-index: var(--qc-z-tooltip);
  padding: 5px 9px;
  border-radius: var(--qc-radius-sm);
  background-color: var(--qc-gray-900);
  color: #ffffff;
  font-family: var(--qc-font-sans);
  font-size: var(--qc-text-xs);
  line-height: 1.35;
  white-space: nowrap;
  box-shadow: var(--qc-shadow-md);
  pointer-events: none;
  animation: qc-fade-in 120ms ease-out;
}

.qc-tooltip--top {
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
}

.qc-tooltip--bottom {
  top: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
}

.qc-tooltip--left {
  right: calc(100% + 8px);
  top: 50%;
  transform: translateY(-50%);
}

.qc-tooltip--right {
  left: calc(100% + 8px);
  top: 50%;
  transform: translateY(-50%);
}
</style>
