<script setup lang="ts">
import { computed, inject, provide } from 'vue'
import { genId } from '../../utils/id'
import type { QCSize } from '../../utils/types'
import { FORM_ITEM_KEY } from '../form/context'
import { RADIO_GROUP_KEY, type QCRadioValue } from './context'

defineOptions({ name: 'QCRadioGroup' })

const props = withDefaults(
  defineProps<{
    modelValue?: QCRadioValue
    disabled?: boolean
    size?: QCSize
    direction?: 'horizontal' | 'vertical'
    variant?: 'default' | 'button'
    name?: string
  }>(),
  {
    disabled: false,
    direction: 'horizontal',
    variant: 'default',
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: QCRadioValue): void
  (e: 'change', value: QCRadioValue): void
}>()

const formItem = inject(FORM_ITEM_KEY, null)
const fallbackName = genId('qc-radio')

function selectValue(val: QCRadioValue) {
  emit('update:modelValue', val)
  emit('change', val)
  formItem?.value.onChange()
}

provide(RADIO_GROUP_KEY, {
  modelValue: computed(() => props.modelValue),
  disabled: computed(() => props.disabled || Boolean(formItem?.value.disabled)),
  size: computed(() => props.size ?? formItem?.value.size),
  variant: computed(() => props.variant),
  name: computed(() => props.name ?? fallbackName),
  selectValue,
})
</script>

<template>
  <div
    role="radiogroup"
    class="qc-radio-group"
    :class="[
      `qc-radio-group--${direction}`,
      { 'is-button-group': variant === 'button' },
    ]"
  >
    <slot />
  </div>
</template>

<style>
.qc-radio-group {
  display: inline-flex;
  flex-wrap: wrap;
  gap: var(--qc-space-3);
}

.qc-radio-group.is-button-group {
  gap: 0;
}

.qc-radio-group--vertical {
  flex-direction: column;
  align-items: flex-start;
  gap: var(--qc-space-2);
}
</style>
