<script setup lang="ts">
import { computed, inject } from 'vue'
import type { QCSize } from '../../utils/types'
import { FORM_ITEM_KEY } from '../form/context'
import { RADIO_GROUP_KEY, type QCRadioValue } from './context'

defineOptions({ name: 'QCRadio' })

const props = withDefaults(
  defineProps<{
    modelValue?: QCRadioValue
    value: QCRadioValue
    label?: string
    disabled?: boolean
    size?: QCSize
    name?: string
  }>(),
  {
    disabled: false,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: QCRadioValue): void
  (e: 'change', value: QCRadioValue): void
}>()

const group = inject(RADIO_GROUP_KEY, null)
const formItem = inject(FORM_ITEM_KEY, null)

const isChecked = computed(() => {
  const current = group ? group.modelValue.value : props.modelValue
  return current === props.value
})

const resolvedSize = computed<QCSize>(
  () => props.size ?? group?.size.value ?? formItem?.value.size ?? 'md',
)
const isDisabled = computed(
  () => props.disabled || Boolean(group?.disabled.value) || Boolean(formItem?.value.disabled),
)
const isButtonVariant = computed(() => group?.variant.value === 'button')
const resolvedName = computed(() => props.name ?? group?.name.value)

function handleChange() {
  if (isDisabled.value) return
  if (group) {
    group.selectValue(props.value)
    return
  }
  emit('update:modelValue', props.value)
  emit('change', props.value)
  formItem?.value.onChange()
}
</script>

<template>
  <label
    class="qc-radio"
    :class="[
      `qc-radio--${resolvedSize}`,
      {
        'is-checked': isChecked,
        'is-disabled': isDisabled,
        'is-button': isButtonVariant,
      },
    ]"
  >
    <input
      type="radio"
      class="qc-radio__native"
      :name="resolvedName"
      :value="value"
      :checked="isChecked"
      :disabled="isDisabled"
      @change="handleChange"
    />
    <span v-if="!isButtonVariant" class="qc-radio__dot" aria-hidden="true" />
    <span class="qc-radio__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<style>
.qc-radio {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
  font-family: var(--qc-font-sans);
  color: var(--qc-text);
}

.qc-radio.is-disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.qc-radio__native {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
  margin: 0;
}

.qc-radio__dot {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--qc-border-strong);
  border-radius: 50%;
  background-color: var(--qc-bg);
  flex-shrink: 0;
  transition: border-color var(--qc-transition-fast), box-shadow var(--qc-transition-fast);
}

.qc-radio__dot::after {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #ffffff;
  transform: scale(0);
  transition: transform var(--qc-transition-fast);
}

.qc-radio--sm .qc-radio__dot {
  width: 14px;
  height: 14px;
}
.qc-radio--sm {
  font-size: var(--qc-text-xs);
}

.qc-radio--md .qc-radio__dot {
  width: 16px;
  height: 16px;
}
.qc-radio--md {
  font-size: var(--qc-text-sm);
}

.qc-radio--lg .qc-radio__dot {
  width: 18px;
  height: 18px;
}
.qc-radio--lg {
  font-size: var(--qc-text-md);
}

.qc-radio:not(.is-disabled):hover .qc-radio__dot {
  border-color: var(--qc-primary);
}

.qc-radio__native:focus-visible + .qc-radio__dot {
  box-shadow: var(--qc-focus-ring);
  border-color: var(--qc-primary);
}

.qc-radio.is-checked .qc-radio__dot {
  border-color: var(--qc-primary);
  background-color: var(--qc-primary);
}

.qc-radio.is-checked .qc-radio__dot::after {
  transform: scale(1);
}

/* Button variant */
.qc-radio.is-button {
  justify-content: center;
  padding: 0 12px;
  border: 1px solid var(--qc-border-strong);
  background-color: var(--qc-bg);
  color: var(--qc-text-secondary);
  transition:
    background-color var(--qc-transition-fast),
    border-color var(--qc-transition-fast),
    color var(--qc-transition-fast);
}

.qc-radio.is-button.qc-radio--sm {
  height: var(--qc-height-sm);
}
.qc-radio.is-button.qc-radio--md {
  height: var(--qc-height-md);
}
.qc-radio.is-button.qc-radio--lg {
  height: var(--qc-height-lg);
}

.qc-radio.is-button:not(:first-child) {
  margin-left: -1px;
}

.qc-radio.is-button:first-child {
  border-top-left-radius: var(--qc-radius-md);
  border-bottom-left-radius: var(--qc-radius-md);
}

.qc-radio.is-button:last-child {
  border-top-right-radius: var(--qc-radius-md);
  border-bottom-right-radius: var(--qc-radius-md);
}

.qc-radio.is-button.is-checked {
  z-index: 1;
  background-color: var(--qc-primary);
  border-color: var(--qc-primary);
  color: var(--qc-text-inverse);
}

.qc-radio.is-button:not(.is-disabled):not(.is-checked):hover {
  color: var(--qc-primary);
}
</style>
