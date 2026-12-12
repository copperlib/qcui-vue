<script setup lang="ts">
import { computed, useSlots } from 'vue'
import type { QCSize } from '../../utils/types'
import QCIcon from '../icon/QCIcon.vue'

defineOptions({ name: 'QCSpinner' })

const props = withDefaults(
  defineProps<{
    size?: QCSize | number
    label?: string
    loading?: boolean
    overlay?: boolean
  }>(),
  {
    size: 'md',
    loading: true,
    overlay: true,
  },
)

const slots = useSlots()

const iconSize = computed(() => {
  if (typeof props.size === 'number') return props.size
  if (props.size === 'sm') return 16
  if (props.size === 'lg') return 32
  return 22
})
</script>

<template>
  <div v-if="slots.default" class="qc-spinner-wrap">
    <slot />
    <div
      v-if="loading"
      role="status"
      aria-live="polite"
      class="qc-spinner__overlay"
      :class="{ 'has-backdrop': overlay }"
    >
      <div class="qc-spinner">
        <QCIcon name="loader" :size="iconSize" spin />
        <span v-if="label" class="qc-spinner__label">{{ label }}</span>
      </div>
    </div>
  </div>
  <div v-else-if="loading" role="status" aria-live="polite" class="qc-spinner">
    <QCIcon name="loader" :size="iconSize" spin />
    <span v-if="label" class="qc-spinner__label">{{ label }}</span>
  </div>
</template>

<style>
.qc-spinner-wrap {
  position: relative;
}

.qc-spinner__overlay {
  position: absolute;
  inset: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
}

.qc-spinner__overlay.has-backdrop {
  background-color: rgba(255, 255, 255, 0.72);
}

:root[data-qc-theme='dark'] .qc-spinner__overlay.has-backdrop,
.qc-dark .qc-spinner__overlay.has-backdrop {
  background-color: rgba(15, 23, 42, 0.72);
}

.qc-spinner {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--qc-primary);
  font-family: var(--qc-font-sans);
}

.qc-spinner__label {
  font-size: var(--qc-text-xs);
  color: var(--qc-text-secondary);
}
</style>
