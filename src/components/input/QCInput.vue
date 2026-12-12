<script setup lang="ts">
import { computed, inject, onMounted, ref } from 'vue'
import type { QCSize, QCValidationStatus } from '../../utils/types'
import { FORM_ITEM_KEY } from '../form/context'
import { useLocale } from '../../locale'
import QCIcon from '../icon/QCIcon.vue'

defineOptions({ name: 'QCInput' })

const props = withDefaults(
  defineProps<{
    modelValue?: string | number
    type?: string
    size?: QCSize
    placeholder?: string
    disabled?: boolean
    readonly?: boolean
    clearable?: boolean
    showPassword?: boolean
    maxlength?: number
    showCount?: boolean
    status?: QCValidationStatus
    prefix?: string
    suffix?: string
    id?: string
    name?: string
    autocomplete?: string
    autofocus?: boolean
  }>(),
  {
    modelValue: '',
    type: 'text',
    disabled: false,
    readonly: false,
    clearable: false,
    showPassword: false,
    showCount: false,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'input', value: string, event: Event): void
  (e: 'change', value: string, event: Event): void
  (e: 'focus', event: FocusEvent): void
  (e: 'blur', event: FocusEvent): void
  (e: 'clear'): void
  (e: 'keydown', event: KeyboardEvent): void
}>()

const formItem = inject(FORM_ITEM_KEY, null)
const { t } = useLocale()

const inputRef = ref<HTMLInputElement | null>(null)
const isFocused = ref(false)
const passwordVisible = ref(false)

const resolvedSize = computed<QCSize>(() => props.size ?? formItem?.value.size ?? 'md')
const resolvedDisabled = computed(() => props.disabled || Boolean(formItem?.value.disabled))
const resolvedStatus = computed<QCValidationStatus>(
  () => props.status ?? formItem?.value.status ?? 'default',
)

const stringValue = computed(() => (props.modelValue === undefined || props.modelValue === null ? '' : String(props.modelValue)))
const resolvedType = computed(() => {
  if (props.showPassword && props.type === 'password') {
    return passwordVisible.value ? 'text' : 'password'
  }
  return props.type
})

const showClearButton = computed(
  () => props.clearable && !resolvedDisabled.value && !props.readonly && stringValue.value.length > 0,
)

function handleInput(event: Event) {
  const val = (event.target as HTMLInputElement).value
  emit('update:modelValue', val)
  emit('input', val, event)
  formItem?.value.onChange()
}

function handleChange(event: Event) {
  const val = (event.target as HTMLInputElement).value
  emit('change', val, event)
}

function handleFocus(event: FocusEvent) {
  isFocused.value = true
  emit('focus', event)
}

function handleBlur(event: FocusEvent) {
  isFocused.value = false
  emit('blur', event)
  formItem?.value.onBlur()
}

function handleClear() {
  emit('update:modelValue', '')
  emit('clear')
  formItem?.value.onChange()
  inputRef.value?.focus()
}

function togglePassword() {
  passwordVisible.value = !passwordVisible.value
}

function focus() {
  inputRef.value?.focus()
}

function blur() {
  inputRef.value?.blur()
}

function select() {
  inputRef.value?.select()
}

onMounted(() => {
  if (props.autofocus) {
    inputRef.value?.focus()
  }
})

defineExpose({
  focus,
  blur,
  select,
  inputRef,
})
</script>

<template>
  <div
    class="qc-input-group"
    :class="[
      `qc-input--${resolvedSize}`,
      `qc-input--status-${resolvedStatus}`,
      {
        'is-focused': isFocused,
        'is-disabled': resolvedDisabled,
        'has-prepend': Boolean($slots.prepend),
        'has-append': Boolean($slots.append),
      },
    ]"
  >
    <div v-if="$slots.prepend" class="qc-input__prepend">
      <slot name="prepend" />
    </div>

    <div class="qc-input__wrapper">
      <span v-if="$slots.prefix || prefix" class="qc-input__prefix">
        <slot name="prefix">{{ prefix }}</slot>
      </span>

      <input
        :id="id"
        ref="inputRef"
        class="qc-input__inner"
        :type="resolvedType"
        :name="name"
        :value="stringValue"
        :placeholder="placeholder"
        :disabled="resolvedDisabled"
        :readonly="readonly"
        :maxlength="maxlength"
        :autocomplete="autocomplete"
        :aria-invalid="resolvedStatus === 'error' || undefined"
        @input="handleInput"
        @change="handleChange"
        @focus="handleFocus"
        @blur="handleBlur"
        @keydown="emit('keydown', $event)"
      />

      <button
        v-if="showClearButton"
        type="button"
        class="qc-input__action"
        :aria-label="t('input.clear')"
        @mousedown.prevent
        @click="handleClear"
      >
        <QCIcon name="close" :size="14" />
      </button>

      <button
        v-if="showPassword && type === 'password'"
        type="button"
        class="qc-input__action"
        :aria-label="passwordVisible ? t('input.hidePassword') : t('input.showPassword')"
        @mousedown.prevent
        @click="togglePassword"
      >
        <QCIcon :name="passwordVisible ? 'eye-off' : 'eye'" :size="14" />
      </button>

      <span v-if="showCount" class="qc-input__count">
        {{ stringValue.length }}<template v-if="maxlength !== undefined">/{{ maxlength }}</template>
      </span>

      <span v-if="$slots.suffix || suffix" class="qc-input__suffix">
        <slot name="suffix">{{ suffix }}</slot>
      </span>
    </div>

    <div v-if="$slots.append" class="qc-input__append">
      <slot name="append" />
    </div>
  </div>
</template>

<style>
.qc-input-group {
  display: inline-flex;
  align-items: stretch;
  width: 100%;
  font-family: var(--qc-font-sans);
}

.qc-input__wrapper {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
  background-color: var(--qc-bg);
  border: 1px solid var(--qc-border-strong);
  border-radius: var(--qc-radius-md);
  padding: 0 10px;
  transition:
    border-color var(--qc-transition-fast),
    box-shadow var(--qc-transition-fast),
    background-color var(--qc-transition-fast);
}

.qc-input--sm .qc-input__wrapper {
  height: var(--qc-height-sm);
  font-size: var(--qc-text-xs);
  padding: 0 8px;
}

.qc-input--md .qc-input__wrapper {
  height: var(--qc-height-md);
  font-size: var(--qc-text-sm);
}

.qc-input--lg .qc-input__wrapper {
  height: var(--qc-height-lg);
  font-size: var(--qc-text-md);
  padding: 0 12px;
}

.qc-input-group:not(.is-disabled):hover .qc-input__wrapper {
  border-color: var(--qc-gray-400);
}

.qc-input-group.is-focused .qc-input__wrapper {
  border-color: var(--qc-primary);
  box-shadow: var(--qc-focus-ring);
}

.qc-input--status-error .qc-input__wrapper {
  border-color: var(--qc-danger);
}

.qc-input--status-error.is-focused .qc-input__wrapper {
  border-color: var(--qc-danger);
  box-shadow: var(--qc-focus-ring-danger);
}

.qc-input--status-success .qc-input__wrapper {
  border-color: var(--qc-success);
}

.qc-input--status-success.is-focused .qc-input__wrapper {
  border-color: var(--qc-success);
  box-shadow: var(--qc-focus-ring-success);
}

.qc-input--status-warning .qc-input__wrapper {
  border-color: var(--qc-warning);
}

.qc-input--status-warning.is-focused .qc-input__wrapper {
  border-color: var(--qc-warning);
  box-shadow: var(--qc-focus-ring-warning);
}

.qc-input-group.is-disabled .qc-input__wrapper {
  background-color: var(--qc-bg-muted);
  border-color: var(--qc-border);
  cursor: not-allowed;
  opacity: 0.7;
}

.qc-input__inner {
  flex: 1;
  width: 100%;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  color: var(--qc-text);
  font-family: inherit;
  font-size: inherit;
  line-height: 1.4;
  padding: 0;
}

.qc-input__inner::placeholder {
  color: var(--qc-text-muted);
}

.qc-input__inner:disabled {
  cursor: not-allowed;
}

.qc-input__prefix,
.qc-input__suffix {
  display: inline-flex;
  align-items: center;
  color: var(--qc-text-muted);
  flex-shrink: 0;
  font-size: 0.92em;
}

.qc-input__count {
  color: var(--qc-text-muted);
  font-size: var(--qc-text-xs);
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
}

.qc-input__action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px;
  border: none;
  background: transparent;
  color: var(--qc-text-muted);
  border-radius: var(--qc-radius-sm);
  cursor: pointer;
  flex-shrink: 0;
  transition: color var(--qc-transition-fast), background-color var(--qc-transition-fast);
}

.qc-input__action:hover {
  color: var(--qc-text);
  background-color: var(--qc-bg-muted);
}

.qc-input__prepend,
.qc-input__append {
  display: inline-flex;
  align-items: center;
  padding: 0 10px;
  background-color: var(--qc-bg-subtle);
  border: 1px solid var(--qc-border-strong);
  color: var(--qc-text-secondary);
  font-size: var(--qc-text-sm);
  white-space: nowrap;
}

.qc-input__prepend {
  border-right: none;
  border-top-left-radius: var(--qc-radius-md);
  border-bottom-left-radius: var(--qc-radius-md);
}

.qc-input__append {
  border-left: none;
  border-top-right-radius: var(--qc-radius-md);
  border-bottom-right-radius: var(--qc-radius-md);
}

.qc-input-group.has-prepend .qc-input__wrapper {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}

.qc-input-group.has-append .qc-input__wrapper {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
</style>
