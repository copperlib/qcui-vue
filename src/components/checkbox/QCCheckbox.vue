<script setup lang="ts">
import { computed, inject } from 'vue'
import type { QCSize } from '../../utils/types'
import { FORM_ITEM_KEY } from '../form/context'
import QCIcon from '../icon/QCIcon.vue'
import { CHECKBOX_GROUP_KEY, type QCCheckboxValue } from './context'

defineOptions({ name: 'QCCheckbox' })

const props = withDefaults(
  defineProps<{
    modelValue?: boolean
    value?: QCCheckboxValue
    label?: string
    disabled?: boolean
    indeterminate?: boolean
    size?: QCSize
  }>(),
  {
    modelValue: false,
    disabled: false,
    indeterminate: false,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'change', value: boolean): void
}>()

const group = inject(CHECKBOX_GROUP_KEY, null)
const formItem = inject(FORM_ITEM_KEY, null)

const isChecked = computed(() => {
  if (group && props.value !== undefined) {
    return group.modelValue.value.includes(props.value)
  }
  return Boolean(props.modelValue)
})

const resolvedSize = computed<QCSize>(
  () => props.size ?? group?.size.value ?? formItem?.value.size ?? 'md',
)

const isDisabled = computed(() => {
  if (props.disabled || group?.disabled.value || formItem?.value.disabled) {
    return true
  }
  if (group && props.value !== undefined) {
    const selected = group.modelValue.value
    const min = group.min.value
    const max = group.max.value
    if (isChecked.value && min !== undefined && selected.length <= min) return true
    if (!isChecked.value && max !== undefined && selected.length >= max) return true
  }
  return false
})

function handleChange(event: Event) {
  if (isDisabled.value) return
  const checked = (event.target as HTMLInputElement).checked
  if (group && props.value !== undefined) {
    group.toggleValue(props.value)
    return
  }
  emit('update:modelValue', checked)
  emit('change', checked)
  formItem?.value.onChange()
}
</script>

<template>
  <label
    class="qc-checkbox"
    :class="[
      `qc-checkbox--${resolvedSize}`,
      {
        'is-checked': isChecked,
        'is-indeterminate': indeterminate,
        'is-disabled': isDisabled,
      },
    ]"
  >
    <input
      type="checkbox"
      class="qc-checkbox__native"
      :checked="isChecked"
      :disabled="isDisabled"
      :indeterminate="indeterminate"
      @change="handleChange"
    />
    <span class="qc-checkbox__box" aria-hidden="true">
      <QCIcon v-if="indeterminate" name="minus" :size="12" />
      <QCIcon v-else-if="isChecked" name="check" :size="12" />
    </span>
    <span v-if="$slots.default || label" class="qc-checkbox__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<style>
.qc-checkbox {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
  font-family: var(--qc-font-sans);
  color: var(--qc-text);
}

.qc-checkbox.is-disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.qc-checkbox__native {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
  margin: 0;
}

.qc-checkbox__box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--qc-border-strong);
  border-radius: var(--qc-radius-sm);
  background-color: var(--qc-bg);
  color: #ffffff;
  flex-shrink: 0;
  transition:
    background-color var(--qc-transition-fast),
    border-color var(--qc-transition-fast),
    box-shadow var(--qc-transition-fast);
}

.qc-checkbox--sm .qc-checkbox__box {
  width: 14px;
  height: 14px;
}
.qc-checkbox--sm {
  font-size: var(--qc-text-xs);
}

.qc-checkbox--md .qc-checkbox__box {
  width: 16px;
  height: 16px;
}
.qc-checkbox--md {
  font-size: var(--qc-text-sm);
}

.qc-checkbox--lg .qc-checkbox__box {
  width: 18px;
  height: 18px;
}
.qc-checkbox--lg {
  font-size: var(--qc-text-md);
}

.qc-checkbox:not(.is-disabled):hover .qc-checkbox__box {
  border-color: var(--qc-primary);
}

.qc-checkbox__native:focus-visible + .qc-checkbox__box {
  box-shadow: var(--qc-focus-ring);
  border-color: var(--qc-primary);
}

.qc-checkbox.is-checked .qc-checkbox__box,
.qc-checkbox.is-indeterminate .qc-checkbox__box {
  background-color: var(--qc-primary);
  border-color: var(--qc-primary);
}

.qc-checkbox__label {
  line-height: 1.4;
}
</style>
