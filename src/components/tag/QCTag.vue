<script setup lang="ts">
import { useLocale } from '../../locale'
import type { QCSize, QCStatus } from '../../utils/types'
import QCIcon from '../icon/QCIcon.vue'

defineOptions({ name: 'QCTag' })

const props = withDefaults(
  defineProps<{
    variant?: QCStatus
    effect?: 'light' | 'solid' | 'outline'
    size?: QCSize
    closable?: boolean
    round?: boolean
    disabled?: boolean
  }>(),
  {
    variant: 'default',
    effect: 'light',
    size: 'md',
    closable: false,
    round: false,
    disabled: false,
  },
)

const emit = defineEmits<{
  (e: 'close', event: MouseEvent): void
  (e: 'click', event: MouseEvent): void
}>()

const { t } = useLocale()

function handleClick(event: MouseEvent) {
  if (props.disabled) return
  emit('click', event)
}

function handleClose(event: MouseEvent) {
  if (props.disabled) return
  emit('close', event)
}
</script>

<template>
  <span
    class="qc-tag"
    :class="[
      `qc-tag--${variant}`,
      `qc-tag--effect-${effect}`,
      `qc-tag--${size}`,
      { 'is-round': round, 'is-disabled': disabled },
    ]"
    @click="handleClick"
  >
    <span class="qc-tag__content">
      <slot />
    </span>
    <button
      v-if="closable"
      type="button"
      class="qc-tag__close"
      :disabled="disabled"
      :aria-label="t('tag.remove')"
      @click.stop="handleClose"
    >
      <QCIcon name="close" :size="12" />
    </button>
  </span>
</template>

<style>
.qc-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: var(--qc-font-sans);
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  border: 1px solid transparent;
  border-radius: var(--qc-radius-sm);
  vertical-align: middle;
}

.qc-tag--sm {
  height: 20px;
  padding: 0 6px;
  font-size: 11px;
}

.qc-tag--md {
  height: 24px;
  padding: 0 8px;
  font-size: var(--qc-text-xs);
}

.qc-tag--lg {
  height: 28px;
  padding: 0 10px;
  font-size: var(--qc-text-sm);
}

.qc-tag.is-round {
  border-radius: var(--qc-radius-full);
}

.qc-tag.is-disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

/* Light effect */
.qc-tag--default.qc-tag--effect-light {
  background-color: var(--qc-bg-muted);
  border-color: var(--qc-border);
  color: var(--qc-text-secondary);
}
.qc-tag--primary.qc-tag--effect-light {
  background-color: var(--qc-primary-soft);
  border-color: var(--qc-primary-border);
  color: var(--qc-primary);
}
.qc-tag--success.qc-tag--effect-light {
  background-color: var(--qc-success-soft);
  border-color: var(--qc-success-border);
  color: var(--qc-success);
}
.qc-tag--warning.qc-tag--effect-light {
  background-color: var(--qc-warning-soft);
  border-color: var(--qc-warning-border);
  color: var(--qc-warning);
}
.qc-tag--danger.qc-tag--effect-light {
  background-color: var(--qc-danger-soft);
  border-color: var(--qc-danger-border);
  color: var(--qc-danger);
}
.qc-tag--info.qc-tag--effect-light {
  background-color: var(--qc-info-soft);
  border-color: var(--qc-info-border);
  color: var(--qc-info);
}

/* Solid effect */
.qc-tag--default.qc-tag--effect-solid {
  background-color: var(--qc-gray-600);
  color: #ffffff;
}
.qc-tag--primary.qc-tag--effect-solid {
  background-color: var(--qc-primary);
  color: #ffffff;
}
.qc-tag--success.qc-tag--effect-solid {
  background-color: var(--qc-success);
  color: #ffffff;
}
.qc-tag--warning.qc-tag--effect-solid {
  background-color: var(--qc-warning);
  color: #ffffff;
}
.qc-tag--danger.qc-tag--effect-solid {
  background-color: var(--qc-danger);
  color: #ffffff;
}
.qc-tag--info.qc-tag--effect-solid {
  background-color: var(--qc-info);
  color: #ffffff;
}

/* Outline effect */
.qc-tag--effect-outline {
  background-color: transparent;
}
.qc-tag--default.qc-tag--effect-outline {
  border-color: var(--qc-border-strong);
  color: var(--qc-text-secondary);
}
.qc-tag--primary.qc-tag--effect-outline {
  border-color: var(--qc-primary);
  color: var(--qc-primary);
}
.qc-tag--success.qc-tag--effect-outline {
  border-color: var(--qc-success);
  color: var(--qc-success);
}
.qc-tag--warning.qc-tag--effect-outline {
  border-color: var(--qc-warning);
  color: var(--qc-warning);
}
.qc-tag--danger.qc-tag--effect-outline {
  border-color: var(--qc-danger);
  color: var(--qc-danger);
}
.qc-tag--info.qc-tag--effect-outline {
  border-color: var(--qc-info);
  color: var(--qc-info);
}

.qc-tag__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1px;
  border: none;
  background: transparent;
  color: currentColor;
  opacity: 0.75;
  border-radius: 50%;
  cursor: pointer;
}

.qc-tag__close:hover:not(:disabled) {
  opacity: 1;
  background-color: rgba(0, 0, 0, 0.1);
}
</style>
