<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, provide, ref } from 'vue'
import type { QCValidationStatus } from '../../utils/types'
import { useLocale } from '../../locale'
import { FORM_ITEM_KEY, FORM_KEY } from './context'
import type { QCFormItemInstance, QCFormRule, QCFormTrigger } from './types'

defineOptions({ name: 'QCFormItem' })

const props = withDefaults(
  defineProps<{
    label?: string
    prop?: string
    required?: boolean
    help?: string
    error?: string
    rules?: QCFormRule | QCFormRule[]
  }>(),
  {
    required: false,
  },
)

const form = inject(FORM_KEY, null)
const { t } = useLocale()
const internalError = ref<string>('')
const initialValue = ref<unknown>(undefined)

function getByPath(obj: Record<string, unknown> | undefined, path: string): unknown {
  if (!obj) return undefined
  return path.split('.').reduce<unknown>((acc, key) => {
    if (acc && typeof acc === 'object' && key in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[key]
    }
    return undefined
  }, obj)
}

function setByPath(obj: Record<string, unknown> | undefined, path: string, value: unknown): void {
  if (!obj) return
  const parts = path.split('.')
  let curr: Record<string, unknown> = obj
  for (let i = 0; i < parts.length - 1; i += 1) {
    const key = parts[i]
    if (!curr[key] || typeof curr[key] !== 'object') return
    curr = curr[key] as Record<string, unknown>
  }
  curr[parts[parts.length - 1]] = value
}

const fieldRules = computed<QCFormRule[]>(() => {
  const fromProp = props.prop && form?.value.rules ? form.value.rules[props.prop] : undefined
  const list: QCFormRule[] = []
  if (fromProp) {
    list.push(...(Array.isArray(fromProp) ? fromProp : [fromProp]))
  }
  if (props.rules) {
    list.push(...(Array.isArray(props.rules) ? props.rules : [props.rules]))
  }
  return list
})

const isRequired = computed(() => props.required || fieldRules.value.some((r) => r.required))
const displayError = computed(() => props.error || internalError.value)
const validationStatus = computed<QCValidationStatus>(() =>
  displayError.value ? 'error' : 'default',
)

const labelStyle = computed(() => {
  const w = form?.value.labelWidth
  if (!w || form?.value.labelPosition === 'top') return undefined
  return { width: typeof w === 'number' ? `${w}px` : w }
})

function isEmpty(val: unknown): boolean {
  if (val === undefined || val === null) return true
  if (typeof val === 'string') return val.trim().length === 0
  if (Array.isArray(val)) return val.length === 0
  return false
}

async function runRule(rule: QCFormRule, val: unknown): Promise<string | null> {
  if (rule.required && isEmpty(val)) {
    const fieldName = props.label || props.prop || t('form.field')
    return rule.message || t('form.required', { field: fieldName })
  }

  if (!isEmpty(val)) {
    if (rule.min !== undefined) {
      const len = typeof val === 'number' ? val : Array.isArray(val) || typeof val === 'string' ? val.length : 0
      if (len < rule.min) {
        return rule.message || t('form.min', { min: rule.min })
      }
    }
    if (rule.max !== undefined) {
      const len = typeof val === 'number' ? val : Array.isArray(val) || typeof val === 'string' ? val.length : 0
      if (len > rule.max) {
        return rule.message || t('form.max', { max: rule.max })
      }
    }
    if (rule.pattern && typeof val === 'string' && !rule.pattern.test(val)) {
      return rule.message || t('form.pattern')
    }
  }

  if (rule.validator) {
    const res = await rule.validator(val, form?.value.model ?? {})
    if (res === false) return rule.message || t('form.validator')
    if (typeof res === 'string' && res.length > 0) return res
  }

  return null
}

async function validate(trigger?: QCFormTrigger): Promise<boolean> {
  const rulesToRun = trigger
    ? fieldRules.value.filter((r) => {
        if (!r.trigger) return true
        return Array.isArray(r.trigger) ? r.trigger.includes(trigger) : r.trigger === trigger
      })
    : fieldRules.value

  if (rulesToRun.length === 0) {
    if (!trigger) internalError.value = ''
    return true
  }

  const val = props.prop ? getByPath(form?.value.model, props.prop) : undefined
  for (const rule of rulesToRun) {
    const err = await runRule(rule, val)
    if (err) {
      internalError.value = err
      return false
    }
  }
  internalError.value = ''
  return true
}

function clearValidate(): void {
  internalError.value = ''
}

function resetField(): void {
  internalError.value = ''
  if (props.prop && form?.value.model) {
    const cloned =
      initialValue.value !== null && typeof initialValue.value === 'object'
        ? JSON.parse(JSON.stringify(initialValue.value))
        : initialValue.value
    setByPath(form.value.model, props.prop, cloned)
  }
}

const instance: QCFormItemInstance = {
  prop: props.prop,
  validate,
  resetField,
  clearValidate,
}

onMounted(() => {
  if (props.prop && form?.value.model) {
    const val = getByPath(form.value.model, props.prop)
    initialValue.value =
      val !== null && typeof val === 'object' ? JSON.parse(JSON.stringify(val)) : val
  }
  form?.value.registerItem(instance)
})

onBeforeUnmount(() => {
  form?.value.unregisterItem(instance)
})

provide(
  FORM_ITEM_KEY,
  computed(() => ({
    status: validationStatus.value,
    size: form?.value.size,
    disabled: form?.value.disabled,
    onBlur: () => {
      void validate('blur')
    },
    onChange: () => {
      void validate('change')
    },
  })),
)

defineExpose({
  validate,
  resetField,
  clearValidate,
})
</script>

<template>
  <div
    class="qc-form-item"
    :class="[
      `qc-form-item--${form?.labelPosition ?? 'top'}`,
      { 'is-error': Boolean(displayError) },
    ]"
  >
    <label v-if="label || $slots.label" class="qc-form-item__label" :style="labelStyle">
      <span v-if="isRequired" class="qc-form-item__required" aria-hidden="true">*</span>
      <slot name="label">{{ label }}</slot>
    </label>

    <div class="qc-form-item__control">
      <slot />
      <div v-if="displayError" role="alert" class="qc-form-item__error">
        {{ displayError }}
      </div>
      <div v-else-if="help" class="qc-form-item__help">
        {{ help }}
      </div>
    </div>
  </div>
</template>

<style>
.qc-form-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.qc-form-item--left,
.qc-form-item--right {
  flex-direction: row;
  align-items: flex-start;
  gap: var(--qc-space-3);
}

.qc-form-item--left .qc-form-item__label,
.qc-form-item--right .qc-form-item__label {
  padding-top: 7px;
  flex-shrink: 0;
}

.qc-form-item--right .qc-form-item__label {
  text-align: right;
  justify-content: flex-end;
}

.qc-form-item__label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: var(--qc-text-sm);
  font-weight: 500;
  color: var(--qc-text);
  line-height: 1.3;
}

.qc-form-item__required {
  color: var(--qc-danger);
}

.qc-form-item__control {
  flex: 1;
  min-width: 0;
}

.qc-form-item__error {
  margin-top: 4px;
  font-size: var(--qc-text-xs);
  color: var(--qc-danger);
  line-height: 1.35;
}

.qc-form-item__help {
  margin-top: 4px;
  font-size: var(--qc-text-xs);
  color: var(--qc-text-muted);
  line-height: 1.35;
}
</style>
