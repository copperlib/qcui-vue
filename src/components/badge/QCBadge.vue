<script setup lang="ts">
import { computed, useSlots } from 'vue'
import type { QCStatus } from '../../utils/types'

defineOptions({ name: 'QCBadge' })

const props = withDefaults(
  defineProps<{
    value?: number | string
    max?: number
    dot?: boolean
    hidden?: boolean
    variant?: Exclude<QCStatus, 'default'> | 'neutral'
    standalone?: boolean
  }>(),
  {
    max: 99,
    dot: false,
    hidden: false,
    variant: 'danger',
    standalone: false,
  },
)

const slots = useSlots()

const displayText = computed(() => {
  if (props.dot) return ''
  if (typeof props.value === 'number') {
    return props.value > props.max ? `${props.max}+` : String(props.value)
  }
  return props.value ?? ''
})

const isVisible = computed(() => {
  if (props.hidden) return false
  if (props.dot) return true
  if (props.value === undefined || props.value === null || props.value === '') return false
  if (typeof props.value === 'number' && props.value <= 0) return false
  return true
})
</script>

<template>
  <span class="qc-badge" :class="{ 'is-standalone': standalone || !slots.default }">
    <slot />
    <sup
      v-if="isVisible"
      class="qc-badge__sup"
      :class="[
        `qc-badge--${variant}`,
        { 'is-dot': dot, 'is-overlay': !standalone && Boolean(slots.default) },
      ]"
    >
      {{ displayText }}
    </sup>
  </span>
</template>

<style>
.qc-badge {
  position: relative;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
  font-family: var(--qc-font-sans);
}

.qc-badge__sup {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: var(--qc-radius-full);
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
  color: #ffffff;
  white-space: nowrap;
  border: 1.5px solid var(--qc-bg);
  font-variant-numeric: tabular-nums;
}

.qc-badge__sup.is-overlay {
  position: absolute;
  top: 0;
  right: 0;
  transform: translate(45%, -45%);
  z-index: 1;
}

.qc-badge__sup.is-dot {
  width: 8px;
  min-width: 8px;
  height: 8px;
  padding: 0;
}

.qc-badge--primary {
  background-color: var(--qc-primary);
}
.qc-badge--success {
  background-color: var(--qc-success);
}
.qc-badge--warning {
  background-color: var(--qc-warning);
}
.qc-badge--danger {
  background-color: var(--qc-danger);
}
.qc-badge--info {
  background-color: var(--qc-info);
}
.qc-badge--neutral {
  background-color: var(--qc-gray-500);
}
</style>
