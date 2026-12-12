<script setup lang="ts">
import { computed, inject } from 'vue'
import type { QCSize } from '../../utils/types'
import QCIcon from '../icon/QCIcon.vue'
import { BUTTON_GROUP_KEY } from './context'

defineOptions({ name: 'QCButton' })

export type QCButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'link'

const props = withDefaults(
  defineProps<{
    variant?: QCButtonVariant
    size?: QCSize
    disabled?: boolean
    loading?: boolean
    block?: boolean
    round?: boolean
    circle?: boolean
    type?: 'button' | 'submit' | 'reset'
    text?: string
  }>(),
  {
    variant: 'primary',
    disabled: false,
    loading: false,
    block: false,
    round: false,
    circle: false,
    type: 'button',
  },
)

const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()

const groupCtx = inject(BUTTON_GROUP_KEY, null)

const resolvedSize = computed<QCSize>(() => props.size ?? groupCtx?.size.value ?? 'md')
const isDisabled = computed(() => props.disabled || props.loading)

function handleClick(event: MouseEvent) {
  if (isDisabled.value) {
    event.preventDefault()
    return
  }
  emit('click', event)
}
</script>

<template>
  <button
    :type="type"
    :disabled="isDisabled"
    :aria-busy="loading || undefined"
    class="qc-btn"
    :class="[
      `qc-btn--${variant}`,
      `qc-btn--${resolvedSize}`,
      {
        'is-disabled': isDisabled,
        'is-loading': loading,
        'is-block': block,
        'is-round': round,
        'is-circle': circle,
      },
    ]"
    @click="handleClick"
  >
    <QCIcon v-if="loading" name="loader" :size="resolvedSize === 'sm' ? 14 : 16" spin />
    <span v-else-if="$slots.prefix" class="qc-btn__affix">
      <slot name="prefix" />
    </span>
    <span v-if="$slots.default || text" class="qc-btn__label">
      <slot>{{ text }}</slot>
    </span>
    <span v-if="$slots.suffix" class="qc-btn__affix">
      <slot name="suffix" />
    </span>
  </button>
</template>

<style>
.qc-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-family: var(--qc-font-sans);
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  border: 1px solid transparent;
  border-radius: var(--qc-radius-md);
  cursor: pointer;
  user-select: none;
  text-decoration: none;
  transition:
    background-color var(--qc-transition-fast),
    border-color var(--qc-transition-fast),
    color var(--qc-transition-fast),
    box-shadow var(--qc-transition-fast),
    opacity var(--qc-transition-fast);
}

.qc-btn:focus-visible {
  outline: none;
  box-shadow: var(--qc-focus-ring);
}

.qc-btn--sm {
  height: var(--qc-height-sm);
  padding: 0 10px;
  font-size: var(--qc-text-xs);
}

.qc-btn--md {
  height: var(--qc-height-md);
  padding: 0 14px;
  font-size: var(--qc-text-sm);
}

.qc-btn--lg {
  height: var(--qc-height-lg);
  padding: 0 18px;
  font-size: var(--qc-text-md);
}

.qc-btn--primary {
  background-color: var(--qc-primary);
  border-color: var(--qc-primary);
  color: var(--qc-text-inverse);
}

.qc-btn--primary:hover:not(.is-disabled) {
  background-color: var(--qc-primary-hover);
  border-color: var(--qc-primary-hover);
}

.qc-btn--primary:active:not(.is-disabled) {
  background-color: var(--qc-primary-active);
  border-color: var(--qc-primary-active);
}

.qc-btn--secondary {
  background-color: var(--qc-bg-muted);
  border-color: var(--qc-border);
  color: var(--qc-text);
}

.qc-btn--secondary:hover:not(.is-disabled) {
  background-color: var(--qc-gray-200);
  border-color: var(--qc-border-strong);
}

:root[data-qc-theme='dark'] .qc-btn--secondary:hover:not(.is-disabled),
.qc-dark .qc-btn--secondary:hover:not(.is-disabled) {
  background-color: var(--qc-gray-700);
}

.qc-btn--outline {
  background-color: transparent;
  border-color: var(--qc-border-strong);
  color: var(--qc-text);
}

.qc-btn--outline:hover:not(.is-disabled) {
  border-color: var(--qc-primary);
  color: var(--qc-primary);
  background-color: var(--qc-primary-soft);
}

.qc-btn--ghost {
  background-color: transparent;
  border-color: transparent;
  color: var(--qc-text-secondary);
}

.qc-btn--ghost:hover:not(.is-disabled) {
  background-color: var(--qc-bg-muted);
  color: var(--qc-text);
}

.qc-btn--danger {
  background-color: var(--qc-danger);
  border-color: var(--qc-danger);
  color: #ffffff;
}

.qc-btn--danger:hover:not(.is-disabled) {
  background-color: var(--qc-danger-hover);
  border-color: var(--qc-danger-hover);
}

.qc-btn--danger:focus-visible {
  box-shadow: var(--qc-focus-ring-danger);
}

.qc-btn--link {
  background-color: transparent;
  border-color: transparent;
  color: var(--qc-primary);
  padding-left: 4px;
  padding-right: 4px;
  height: auto;
}

.qc-btn--link:hover:not(.is-disabled) {
  color: var(--qc-primary-hover);
  text-decoration: underline;
}

.qc-btn.is-block {
  display: flex;
  width: 100%;
}

.qc-btn.is-round {
  border-radius: var(--qc-radius-full);
}

.qc-btn.is-circle {
  border-radius: var(--qc-radius-full);
  padding: 0;
}

.qc-btn.is-circle.qc-btn--sm {
  width: var(--qc-height-sm);
}

.qc-btn.is-circle.qc-btn--md {
  width: var(--qc-height-md);
}

.qc-btn.is-circle.qc-btn--lg {
  width: var(--qc-height-lg);
}

.qc-btn.is-disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.qc-btn__affix {
  display: inline-flex;
  align-items: center;
}

.qc-btn__label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
</style>
