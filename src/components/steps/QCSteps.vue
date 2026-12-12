<script setup lang="ts">
import type { QCSize } from '../../utils/types'
import QCIcon from '../icon/QCIcon.vue'
import type { QCStepItem, QCStepStatus } from './types'

defineOptions({ name: 'QCSteps' })

const props = withDefaults(
  defineProps<{
    active?: number
    items: QCStepItem[]
    direction?: 'horizontal' | 'vertical'
    clickable?: boolean
    size?: QCSize
  }>(),
  {
    active: 0,
    direction: 'horizontal',
    clickable: false,
    size: 'md',
  },
)

const emit = defineEmits<{
  (e: 'step-click', index: number, item: QCStepItem): void
}>()

function getStatus(item: QCStepItem, index: number): QCStepStatus {
  if (item.status) return item.status
  if (index < props.active) return 'finish'
  if (index === props.active) return 'process'
  return 'wait'
}

function handleStepClick(item: QCStepItem, index: number) {
  if (!props.clickable || item.disabled) return
  emit('step-click', index, item)
}
</script>

<template>
  <div class="qc-steps" :class="[`qc-steps--${direction}`, `qc-steps--${size}`]">
    <div
      v-for="(item, idx) in items"
      :key="idx"
      class="qc-step"
      :class="[
        `qc-step--${getStatus(item, idx)}`,
        { 'is-clickable': clickable && !item.disabled, 'is-disabled': item.disabled },
      ]"
      @click="handleStepClick(item, idx)"
    >
      <div class="qc-step__head">
        <div class="qc-step__icon">
          <QCIcon v-if="getStatus(item, idx) === 'finish'" name="check" :size="14" />
          <QCIcon v-else-if="getStatus(item, idx) === 'error'" name="close" :size="14" />
          <span v-else>{{ idx + 1 }}</span>
        </div>
        <div v-if="idx < items.length - 1" class="qc-step__line" />
      </div>

      <div class="qc-step__body">
        <div class="qc-step__title">{{ item.title }}</div>
        <div v-if="item.description" class="qc-step__desc">{{ item.description }}</div>
      </div>
    </div>
  </div>
</template>

<style>
.qc-steps {
  display: flex;
  width: 100%;
  font-family: var(--qc-font-sans);
}

.qc-steps--vertical {
  flex-direction: column;
}

.qc-step {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.qc-steps--vertical .qc-step {
  flex-direction: row;
  gap: 12px;
  padding-bottom: 16px;
}

.qc-step.is-clickable {
  cursor: pointer;
}

.qc-step.is-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.qc-step__head {
  display: flex;
  align-items: center;
  gap: 8px;
}

.qc-steps--vertical .qc-step__head {
  flex-direction: column;
}

.qc-step__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1.5px solid var(--qc-border-strong);
  background-color: var(--qc-bg);
  color: var(--qc-text-muted);
  font-size: var(--qc-text-xs);
  font-weight: 600;
  flex-shrink: 0;
  transition: all var(--qc-transition-fast);
}

.qc-steps--sm .qc-step__icon {
  width: 24px;
  height: 24px;
}

.qc-step--process .qc-step__icon {
  border-color: var(--qc-primary);
  background-color: var(--qc-primary);
  color: #ffffff;
}

.qc-step--finish .qc-step__icon {
  border-color: var(--qc-primary);
  background-color: var(--qc-primary-soft);
  color: var(--qc-primary);
}

.qc-step--error .qc-step__icon {
  border-color: var(--qc-danger);
  background-color: var(--qc-danger-soft);
  color: var(--qc-danger);
}

.qc-step__line {
  flex: 1;
  height: 1.5px;
  background-color: var(--qc-border);
  margin-right: 8px;
}

.qc-steps--vertical .qc-step__line {
  width: 1.5px;
  min-height: 20px;
  margin-right: 0;
}

.qc-step--finish .qc-step__line {
  background-color: var(--qc-primary);
}

.qc-step__title {
  font-size: var(--qc-text-sm);
  font-weight: 600;
  color: var(--qc-text);
}

.qc-step--wait .qc-step__title {
  color: var(--qc-text-muted);
  font-weight: 500;
}

.qc-step--error .qc-step__title {
  color: var(--qc-danger);
}

.qc-step__desc {
  font-size: var(--qc-text-xs);
  color: var(--qc-text-muted);
  margin-top: 2px;
}
</style>
