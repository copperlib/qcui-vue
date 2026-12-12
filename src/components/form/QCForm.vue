<script setup lang="ts">
import { computed, provide } from 'vue'
import type { QCSize } from '../../utils/types'
import { FORM_KEY } from './context'
import type { QCFormItemInstance, QCFormRules } from './types'

defineOptions({ name: 'QCForm' })

const props = withDefaults(
  defineProps<{
    model?: Record<string, unknown>
    rules?: QCFormRules
    labelWidth?: string | number
    labelPosition?: 'left' | 'right' | 'top'
    size?: QCSize
    disabled?: boolean
    inline?: boolean
  }>(),
  {
    labelPosition: 'top',
    disabled: false,
    inline: false,
  },
)

const items = new Set<QCFormItemInstance>()

function registerItem(item: QCFormItemInstance) {
  items.add(item)
}

function unregisterItem(item: QCFormItemInstance) {
  items.delete(item)
}

const formContext = computed(() => ({
  model: props.model,
  rules: props.rules,
  labelWidth: props.labelWidth,
  labelPosition: props.labelPosition,
  size: props.size,
  disabled: props.disabled,
  registerItem,
  unregisterItem,
}))

provide(FORM_KEY, formContext)

async function validate(): Promise<boolean> {
  const results = await Promise.all(Array.from(items).map((item) => item.validate()))
  return results.every(Boolean)
}

async function validateField(prop: string): Promise<boolean> {
  const targets = Array.from(items).filter((item) => item.prop === prop)
  if (targets.length === 0) return true
  const results = await Promise.all(targets.map((item) => item.validate()))
  return results.every(Boolean)
}

function resetFields(): void {
  items.forEach((item) => item.resetField())
}

function clearValidate(propList?: string[]): void {
  items.forEach((item) => {
    if (!propList || (item.prop && propList.includes(item.prop))) {
      item.clearValidate()
    }
  })
}

defineExpose({
  validate,
  validateField,
  resetFields,
  clearValidate,
})
</script>

<template>
  <form
    class="qc-form"
    :class="[
      `qc-form--label-${labelPosition}`,
      { 'is-inline': inline },
    ]"
    @submit.prevent
  >
    <slot />
  </form>
</template>

<style>
.qc-form {
  display: flex;
  flex-direction: column;
  gap: var(--qc-space-4);
  font-family: var(--qc-font-sans);
}

.qc-form.is-inline {
  flex-direction: row;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--qc-space-4);
}
</style>
