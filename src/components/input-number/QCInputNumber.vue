<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import type { QCSize } from '../../utils/types'
import { FORM_ITEM_KEY } from '../form/context'
import { useLocale } from '../../locale'
import QCIcon from '../icon/QCIcon.vue'

defineOptions({ name: 'QCInputNumber' })

const props = withDefaults(
  defineProps<{
    modelValue?: number | null
    min?: number
    max?: number
    step?: number
    precision?: number
    size?: QCSize
    disabled?: boolean
    readonly?: boolean
    placeholder?: string
    controls?: boolean
  }>(),
  {
    modelValue: 0,
    min: -Infinity,
    max: Infinity,
    step: 1,
    disabled: false,
    readonly: false,
    controls: true,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: number | null): void
  (e: 'change', value: number | null): void
  (e: 'focus', event: FocusEvent): void
  (e: 'blur', event: FocusEvent): void
}>()

const formItem = inject(FORM_ITEM_KEY, null)
const { t } = useLocale()
const isFocused = ref(false)
const userText = ref<string | null>(null)

const resolvedSize = computed<QCSize>(() => props.size ?? formItem?.value.size ?? 'md')
const resolvedDisabled = computed(() => props.disabled || Boolean(formItem?.value.disabled))

function toPrecision(val: number): number {
  if (props.precision !== undefined) {
    return Number(val.toFixed(props.precision))
  }
  const stepStr = String(props.step)
  const decimals = stepStr.includes('.') ? stepStr.split('.')[1].length : 0
  return decimals > 0 ? Number(val.toFixed(decimals)) : val
}

function clamp(val: number): number {
  return Math.min(props.max, Math.max(props.min, toPrecision(val)))
}

const displayValue = computed(() => {
  if (userText.value !== null) return userText.value
  if (props.modelValue === null || props.modelValue === undefined || Number.isNaN(props.modelValue)) {
    return ''
  }
  return props.precision !== undefined
    ? props.modelValue.toFixed(props.precision)
    : String(props.modelValue)
})

const canDecrease = computed(
  () => !resolvedDisabled.value && !props.readonly && (props.modelValue ?? 0) > props.min,
)
const canIncrease = computed(
  () => !resolvedDisabled.value && !props.readonly && (props.modelValue ?? 0) < props.max,
)

function commitValue(next: number | null) {
  userText.value = null
  const clamped = next === null ? null : clamp(next)
  emit('update:modelValue', clamped)
  emit('change', clamped)
  formItem?.value.onChange()
}

function stepBy(delta: number) {
  if (resolvedDisabled.value || props.readonly) return
  const base = typeof props.modelValue === 'number' && !Number.isNaN(props.modelValue) ? props.modelValue : 0
  commitValue(base + delta)
}

function handleInput(event: Event) {
  const raw = (event.target as HTMLInputElement).value
  userText.value = raw
  if (raw.trim() === '') {
    emit('update:modelValue', null)
    return
  }
  const parsed = Number(raw)
  if (!Number.isNaN(parsed)) {
    emit('update:modelValue', clamp(parsed))
  }
}

function handleFocus(event: FocusEvent) {
  isFocused.value = true
  emit('focus', event)
}

function handleBlur(event: FocusEvent) {
  isFocused.value = false
  if (userText.value !== null) {
    const trimmed = userText.value.trim()
    if (trimmed === '') {
      commitValue(null)
    } else {
      const parsed = Number(trimmed)
      if (!Number.isNaN(parsed)) {
        commitValue(parsed)
      } else {
        userText.value = null
      }
    }
  }
  emit('blur', event)
  formItem?.value.onBlur()
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowUp') {
    event.preventDefault()
    stepBy(props.step)
  } else if (event.key === 'ArrowDown') {
    event.preventDefault()
    stepBy(-props.step)
  }
}
</script>

<template>
  <div
    class="qc-input-number"
    :class="[
      `qc-input-number--${resolvedSize}`,
      {
        'is-focused': isFocused,
        'is-disabled': resolvedDisabled,
        'is-error': formItem?.status === 'error',
      },
    ]"
  >
    <button
      v-if="controls"
      type="button"
      class="qc-input-number__btn qc-input-number__btn--dec"
      :disabled="!canDecrease"
      :aria-label="t('inputNumber.decrease')"
      @mousedown.prevent
      @click="stepBy(-step)"
    >
      <QCIcon name="minus" :size="14" />
    </button>

    <input
      type="text"
      inputmode="decimal"
      role="spinbutton"
      class="qc-input-number__inner"
      :value="displayValue"
      :placeholder="placeholder"
      :disabled="resolvedDisabled"
      :readonly="readonly"
      :aria-valuenow="modelValue ?? undefined"
      :aria-valuemin="Number.isFinite(min) ? min : undefined"
      :aria-valuemax="Number.isFinite(max) ? max : undefined"
      @input="handleInput"
      @focus="handleFocus"
      @blur="handleBlur"
      @keydown="handleKeydown"
    />

    <button
      v-if="controls"
      type="button"
      class="qc-input-number__btn qc-input-number__btn--inc"
      :disabled="!canIncrease"
      :aria-label="t('inputNumber.increase')"
      @mousedown.prevent
      @click="stepBy(step)"
    >
      <QCIcon name="plus" :size="14" />
    </button>
  </div>
</template>

<style>
.qc-input-number {
  display: inline-flex;
  align-items: stretch;
  width: 150px;
  background-color: var(--qc-bg);
  border: 1px solid var(--qc-border-strong);
  border-radius: var(--qc-radius-md);
  overflow: hidden;
  font-family: var(--qc-font-sans);
  transition:
    border-color var(--qc-transition-fast),
    box-shadow var(--qc-transition-fast);
}

.qc-input-number--sm {
  height: var(--qc-height-sm);
  font-size: var(--qc-text-xs);
}

.qc-input-number--md {
  height: var(--qc-height-md);
  font-size: var(--qc-text-sm);
}

.qc-input-number--lg {
  height: var(--qc-height-lg);
  font-size: var(--qc-text-md);
}

.qc-input-number.is-focused {
  border-color: var(--qc-primary);
  box-shadow: var(--qc-focus-ring);
}

.qc-input-number.is-error {
  border-color: var(--qc-danger);
}

.qc-input-number.is-disabled {
  background-color: var(--qc-bg-muted);
  border-color: var(--qc-border);
  opacity: 0.7;
  cursor: not-allowed;
}

.qc-input-number__inner {
  flex: 1;
  min-width: 0;
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: var(--qc-text);
  font-family: inherit;
  font-size: inherit;
  text-align: center;
  padding: 0 8px;
  font-variant-numeric: tabular-nums;
}

.qc-input-number__inner:disabled {
  cursor: not-allowed;
}

.qc-input-number__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  flex-shrink: 0;
  border: none;
  background-color: var(--qc-bg-subtle);
  color: var(--qc-text-secondary);
  cursor: pointer;
  transition: background-color var(--qc-transition-fast), color var(--qc-transition-fast);
}

.qc-input-number__btn--dec {
  border-right: 1px solid var(--qc-border);
}

.qc-input-number__btn--inc {
  border-left: 1px solid var(--qc-border);
}

.qc-input-number__btn:hover:not(:disabled) {
  background-color: var(--qc-bg-muted);
  color: var(--qc-primary);
}

.qc-input-number__btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>
