<script setup lang="ts">
import { computed, inject, provide } from 'vue'
import type { QCSize } from '../../utils/types'
import { FORM_ITEM_KEY } from '../form/context'
import { CHECKBOX_GROUP_KEY, type QCCheckboxValue } from './context'

defineOptions({ name: 'QCCheckboxGroup' })

const props = withDefaults(
  defineProps<{
    modelValue?: QCCheckboxValue[]
    disabled?: boolean
    size?: QCSize
    direction?: 'horizontal' | 'vertical'
    min?: number
    max?: number
  }>(),
  {
    modelValue: () => [],
    disabled: false,
    direction: 'horizontal',
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: QCCheckboxValue[]): void
  (e: 'change', value: QCCheckboxValue[]): void
}>()

const formItem = inject(FORM_ITEM_KEY, null)

function toggleValue(val: QCCheckboxValue) {
  const current = [...props.modelValue]
  const index = current.indexOf(val)
  if (index >= 0) {
    if (props.min !== undefined && current.length <= props.min) return
    current.splice(index, 1)
  } else {
    if (props.max !== undefined && current.length >= props.max) return
    current.push(val)
  }
  emit('update:modelValue', current)
  emit('change', current)
  formItem?.value.onChange()
}

provide(CHECKBOX_GROUP_KEY, {
  modelValue: computed(() => props.modelValue),
  disabled: computed(() => props.disabled || Boolean(formItem?.value.disabled)),
  size: computed(() => props.size ?? formItem?.value.size),
  min: computed(() => props.min),
  max: computed(() => props.max),
  toggleValue,
})
</script>

<template>
  <div
    role="group"
    class="qc-checkbox-group"
    :class="`qc-checkbox-group--${direction}`"
  >
    <slot />
  </div>
</template>

<style>
.qc-checkbox-group {
  display: inline-flex;
  flex-wrap: wrap;
  gap: var(--qc-space-3);
}

.qc-checkbox-group--vertical {
  flex-direction: column;
  align-items: flex-start;
  gap: var(--qc-space-2);
}
</style>
