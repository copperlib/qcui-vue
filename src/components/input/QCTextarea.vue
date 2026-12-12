<script setup lang="ts">
import { computed, inject, nextTick, onMounted, ref, watch } from 'vue'
import type { QCValidationStatus } from '../../utils/types'
import { FORM_ITEM_KEY } from '../form/context'
import { useLocale } from '../../locale'
import QCIcon from '../icon/QCIcon.vue'

defineOptions({ name: 'QCTextarea' })

const props = withDefaults(
  defineProps<{
    modelValue?: string
    placeholder?: string
    rows?: number
    disabled?: boolean
    readonly?: boolean
    clearable?: boolean
    maxlength?: number
    showCount?: boolean
    autosize?: boolean | { minRows?: number; maxRows?: number }
    resize?: 'none' | 'vertical' | 'horizontal' | 'both'
    status?: QCValidationStatus
    id?: string
    name?: string
  }>(),
  {
    modelValue: '',
    rows: 3,
    disabled: false,
    readonly: false,
    clearable: false,
    showCount: false,
    autosize: false,
    resize: 'vertical',
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'input', value: string, event: Event): void
  (e: 'change', value: string, event: Event): void
  (e: 'focus', event: FocusEvent): void
  (e: 'blur', event: FocusEvent): void
  (e: 'clear'): void
}>()

const formItem = inject(FORM_ITEM_KEY, null)
const { t } = useLocale()

const textareaRef = ref<HTMLTextAreaElement | null>(null)
const isFocused = ref(false)

const resolvedDisabled = computed(() => props.disabled || Boolean(formItem?.value.disabled))
const resolvedStatus = computed<QCValidationStatus>(
  () => props.status ?? formItem?.value.status ?? 'default',
)

const stringValue = computed(() => props.modelValue ?? '')

const showClearButton = computed(
  () => props.clearable && !resolvedDisabled.value && !props.readonly && stringValue.value.length > 0,
)

function adjustHeight() {
  const el = textareaRef.value
  if (!el || !props.autosize) return
  el.style.height = 'auto'
  const lineHeight = 20
  const paddingY = 16
  let targetHeight = el.scrollHeight
  if (typeof props.autosize === 'object') {
    if (props.autosize.minRows) {
      targetHeight = Math.max(targetHeight, props.autosize.minRows * lineHeight + paddingY)
    }
    if (props.autosize.maxRows) {
      targetHeight = Math.min(targetHeight, props.autosize.maxRows * lineHeight + paddingY)
    }
  }
  el.style.height = `${targetHeight}px`
}

watch(
  () => props.modelValue,
  () => {
    if (props.autosize) {
      nextTick(adjustHeight)
    }
  },
)

onMounted(() => {
  if (props.autosize) {
    adjustHeight()
  }
})

function handleInput(event: Event) {
  const val = (event.target as HTMLTextAreaElement).value
  emit('update:modelValue', val)
  emit('input', val, event)
  formItem?.value.onChange()
  if (props.autosize) adjustHeight()
}

function handleChange(event: Event) {
  const val = (event.target as HTMLTextAreaElement).value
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
  nextTick(() => {
    adjustHeight()
    textareaRef.value?.focus()
  })
}

function focus() {
  textareaRef.value?.focus()
}

function blur() {
  textareaRef.value?.blur()
}

defineExpose({
  focus,
  blur,
  textareaRef,
})
</script>

<template>
  <div
    class="qc-textarea"
    :class="[
      `qc-textarea--status-${resolvedStatus}`,
      {
        'is-focused': isFocused,
        'is-disabled': resolvedDisabled,
      },
    ]"
  >
    <textarea
      :id="id"
      ref="textareaRef"
      class="qc-textarea__inner"
      :name="name"
      :rows="rows"
      :value="stringValue"
      :placeholder="placeholder"
      :disabled="resolvedDisabled"
      :readonly="readonly"
      :maxlength="maxlength"
      :aria-invalid="resolvedStatus === 'error' || undefined"
      :style="{ resize: autosize ? 'none' : resize }"
      @input="handleInput"
      @change="handleChange"
      @focus="handleFocus"
      @blur="handleBlur"
    />
    <button
      v-if="showClearButton"
      type="button"
      class="qc-textarea__clear"
      :aria-label="t('textarea.clear')"
      @mousedown.prevent
      @click="handleClear"
    >
      <QCIcon name="close" :size="14" />
    </button>
    <span v-if="showCount" class="qc-textarea__count">
      {{ stringValue.length }}<template v-if="maxlength !== undefined">/{{ maxlength }}</template>
    </span>
  </div>
</template>

<style>
.qc-textarea {
  position: relative;
  display: inline-block;
  width: 100%;
  font-family: var(--qc-font-sans);
}

.qc-textarea__inner {
  display: block;
  width: 100%;
  min-height: 68px;
  padding: 8px 10px;
  font-family: inherit;
  font-size: var(--qc-text-sm);
  line-height: 1.45;
  color: var(--qc-text);
  background-color: var(--qc-bg);
  border: 1px solid var(--qc-border-strong);
  border-radius: var(--qc-radius-md);
  outline: none;
  transition:
    border-color var(--qc-transition-fast),
    box-shadow var(--qc-transition-fast);
}

.qc-textarea__inner::placeholder {
  color: var(--qc-text-muted);
}

.qc-textarea:not(.is-disabled):hover .qc-textarea__inner {
  border-color: var(--qc-gray-400);
}

.qc-textarea.is-focused .qc-textarea__inner {
  border-color: var(--qc-primary);
  box-shadow: var(--qc-focus-ring);
}

.qc-textarea--status-error .qc-textarea__inner {
  border-color: var(--qc-danger);
}

.qc-textarea--status-error.is-focused .qc-textarea__inner {
  box-shadow: var(--qc-focus-ring-danger);
}

.qc-textarea--status-success .qc-textarea__inner {
  border-color: var(--qc-success);
}

.qc-textarea--status-warning .qc-textarea__inner {
  border-color: var(--qc-warning);
}

.qc-textarea.is-disabled .qc-textarea__inner {
  background-color: var(--qc-bg-muted);
  border-color: var(--qc-border);
  cursor: not-allowed;
  opacity: 0.7;
}

.qc-textarea__clear {
  position: absolute;
  top: 8px;
  right: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px;
  border: none;
  background: var(--qc-bg);
  color: var(--qc-text-muted);
  border-radius: var(--qc-radius-sm);
  cursor: pointer;
}

.qc-textarea__clear:hover {
  color: var(--qc-text);
  background-color: var(--qc-bg-muted);
}

.qc-textarea__count {
  position: absolute;
  right: 10px;
  bottom: 6px;
  font-size: var(--qc-text-xs);
  color: var(--qc-text-muted);
  pointer-events: none;
  font-variant-numeric: tabular-nums;
}
</style>
