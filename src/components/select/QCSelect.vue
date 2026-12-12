<script setup lang="ts">
import { computed, inject, nextTick, ref, watch } from 'vue'
import { useClickOutside } from '../../composables/useClickOutside'
import type { QCSize, QCValidationStatus } from '../../utils/types'
import { FORM_ITEM_KEY } from '../form/context'
import { useLocale } from '../../locale'
import QCIcon from '../icon/QCIcon.vue'
import type { QCSelectOption, QCSelectValue } from './types'

defineOptions({ name: 'QCSelect' })

const props = withDefaults(
  defineProps<{
    modelValue?: QCSelectValue | QCSelectValue[] | null
    options?: QCSelectOption[]
    multiple?: boolean
    searchable?: boolean
    clearable?: boolean
    disabled?: boolean
    placeholder?: string
    size?: QCSize
    status?: QCValidationStatus
    emptyText?: string
    maxTagCount?: number
  }>(),
  {
    modelValue: null,
    options: () => [],
    multiple: false,
    searchable: false,
    clearable: false,
    disabled: false,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: QCSelectValue | QCSelectValue[] | null): void
  (e: 'change', value: QCSelectValue | QCSelectValue[] | null): void
  (e: 'visible-change', visible: boolean): void
  (e: 'clear'): void
}>()

const formItem = inject(FORM_ITEM_KEY, null)
const { t } = useLocale()
const rootRef = ref<HTMLElement | null>(null)
const searchInputRef = ref<HTMLInputElement | null>(null)

const resolvedPlaceholder = computed(() =>
  props.placeholder !== undefined ? props.placeholder : t('select.placeholder'),
)
const resolvedEmptyText = computed(() =>
  props.emptyText !== undefined ? props.emptyText : t('select.emptyText'),
)

const isOpen = ref(false)
const searchQuery = ref('')
const activeIndex = ref(-1)

const resolvedSize = computed<QCSize>(() => props.size ?? formItem?.value.size ?? 'md')
const resolvedDisabled = computed(() => props.disabled || Boolean(formItem?.value.disabled))
const resolvedStatus = computed<QCValidationStatus>(
  () => props.status ?? formItem?.value.status ?? 'default',
)

const selectedValues = computed<QCSelectValue[]>(() => {
  if (props.multiple) {
    return Array.isArray(props.modelValue) ? props.modelValue : []
  }
  return props.modelValue !== null && props.modelValue !== undefined && props.modelValue !== ''
    ? [props.modelValue as QCSelectValue]
    : []
})

const selectedOptions = computed(() =>
  selectedValues.value
    .map((v) => props.options.find((opt) => opt.value === v) ?? { label: String(v), value: v })
    .filter(Boolean),
)

const visibleTags = computed(() => {
  if (props.maxTagCount === undefined) return selectedOptions.value
  return selectedOptions.value.slice(0, props.maxTagCount)
})

const hiddenTagCount = computed(() => {
  if (props.maxTagCount === undefined) return 0
  return Math.max(0, selectedOptions.value.length - props.maxTagCount)
})

const filteredOptions = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return props.options
  return props.options.filter((opt) => opt.label.toLowerCase().includes(q))
})

const hasSelection = computed(() => selectedValues.value.length > 0)

function setOpen(next: boolean) {
  if (resolvedDisabled.value && next) return
  if (isOpen.value === next) return
  isOpen.value = next
  emit('visible-change', next)
  if (next) {
    activeIndex.value = filteredOptions.value.findIndex((o) => !o.disabled)
    if (props.searchable) {
      nextTick(() => searchInputRef.value?.focus())
    }
  } else {
    searchQuery.value = ''
    formItem?.value.onBlur()
  }
}

useClickOutside(rootRef, () => {
  if (isOpen.value) setOpen(false)
})

function toggleOpen() {
  setOpen(!isOpen.value)
}

function isSelected(val: QCSelectValue): boolean {
  return selectedValues.value.includes(val)
}

function selectOption(opt: QCSelectOption) {
  if (opt.disabled) return
  if (props.multiple) {
    const next = [...selectedValues.value]
    const idx = next.indexOf(opt.value)
    if (idx >= 0) {
      next.splice(idx, 1)
    } else {
      next.push(opt.value)
    }
    emit('update:modelValue', next)
    emit('change', next)
    formItem?.value.onChange()
  } else {
    emit('update:modelValue', opt.value)
    emit('change', opt.value)
    formItem?.value.onChange()
    setOpen(false)
  }
}

function removeTag(val: QCSelectValue) {
  if (resolvedDisabled.value) return
  const next = selectedValues.value.filter((item) => item !== val)
  emit('update:modelValue', next)
  emit('change', next)
  formItem?.value.onChange()
}

function handleClear() {
  if (resolvedDisabled.value) return
  const next = props.multiple ? [] : null
  emit('update:modelValue', next)
  emit('change', next)
  emit('clear')
  formItem?.value.onChange()
}

function moveActive(step: number) {
  const opts = filteredOptions.value
  if (opts.length === 0) return
  let idx = activeIndex.value
  for (let i = 0; i < opts.length; i += 1) {
    idx = (idx + step + opts.length) % opts.length
    if (!opts[idx].disabled) {
      activeIndex.value = idx
      return
    }
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (resolvedDisabled.value) return
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    if (!isOpen.value) setOpen(true)
    else moveActive(1)
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    if (!isOpen.value) setOpen(true)
    else moveActive(-1)
  } else if (event.key === 'Enter') {
    if (!isOpen.value) {
      event.preventDefault()
      setOpen(true)
    } else if (activeIndex.value >= 0 && filteredOptions.value[activeIndex.value]) {
      event.preventDefault()
      selectOption(filteredOptions.value[activeIndex.value])
    }
  } else if (event.key === 'Escape' && isOpen.value) {
    event.preventDefault()
    setOpen(false)
  }
}

watch(filteredOptions, (opts) => {
  if (activeIndex.value >= opts.length) {
    activeIndex.value = opts.findIndex((o) => !o.disabled)
  }
})
</script>

<template>
  <div
    ref="rootRef"
    class="qc-select"
    :class="[
      `qc-select--${resolvedSize}`,
      `qc-select--status-${resolvedStatus}`,
      {
        'is-open': isOpen,
        'is-disabled': resolvedDisabled,
        'is-multiple': multiple,
      },
    ]"
    @keydown="handleKeydown"
  >
    <div
      role="combobox"
      :tabindex="resolvedDisabled ? -1 : 0"
      :aria-expanded="isOpen"
      :aria-disabled="resolvedDisabled || undefined"
      aria-haspopup="listbox"
      class="qc-select__trigger"
      @click="toggleOpen"
    >
      <div class="qc-select__value">
        <template v-if="multiple && selectedOptions.length > 0">
          <span v-for="item in visibleTags" :key="String(item.value)" class="qc-select__tag">
            <span>{{ item.label }}</span>
            <button
              type="button"
              class="qc-select__tag-close"
              :aria-label="t('select.removeItem')"
              @click.stop="removeTag(item.value)"
            >
              <QCIcon name="close" :size="11" />
            </button>
          </span>
          <span v-if="hiddenTagCount > 0" class="qc-select__tag">+{{ hiddenTagCount }}</span>
        </template>
        <span v-else-if="!multiple && selectedOptions.length > 0" class="qc-select__single">
          {{ selectedOptions[0].label }}
        </span>
        <span v-else class="qc-select__placeholder">{{ resolvedPlaceholder }}</span>
      </div>

      <button
        v-if="clearable && hasSelection && !resolvedDisabled"
        type="button"
        class="qc-select__clear"
        :aria-label="t('select.clear')"
        @click.stop="handleClear"
      >
        <QCIcon name="close" :size="14" />
      </button>

      <span class="qc-select__arrow">
        <QCIcon name="chevron-down" :size="14" />
      </span>
    </div>

    <div v-if="isOpen" class="qc-select__dropdown">
      <div v-if="searchable" class="qc-select__search">
        <QCIcon name="search" :size="14" />
        <input
          ref="searchInputRef"
          v-model="searchQuery"
          type="text"
          class="qc-select__search-input"
          :placeholder="t('select.searchPlaceholder')"
          @click.stop
        />
      </div>

      <ul role="listbox" :aria-multiselectable="multiple || undefined" class="qc-select__list">
        <li
          v-for="(opt, idx) in filteredOptions"
          :key="String(opt.value)"
          role="option"
          :aria-selected="isSelected(opt.value)"
          :aria-disabled="opt.disabled || undefined"
          class="qc-select__option"
          :class="{
            'is-selected': isSelected(opt.value),
            'is-disabled': opt.disabled,
            'is-active': idx === activeIndex,
          }"
          @mouseenter="activeIndex = idx"
          @click="selectOption(opt)"
        >
          <span>{{ opt.label }}</span>
          <QCIcon v-if="isSelected(opt.value)" name="check" :size="14" />
        </li>
        <li v-if="filteredOptions.length === 0" class="qc-select__empty">
          {{ resolvedEmptyText }}
        </li>
      </ul>
    </div>
  </div>
</template>

<style>
.qc-select {
  position: relative;
  display: inline-block;
  width: 100%;
  font-family: var(--qc-font-sans);
}

.qc-select__trigger {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  background-color: var(--qc-bg);
  border: 1px solid var(--qc-border-strong);
  border-radius: var(--qc-radius-md);
  padding: 2px 10px;
  cursor: pointer;
  outline: none;
  transition:
    border-color var(--qc-transition-fast),
    box-shadow var(--qc-transition-fast);
}

.qc-select--sm .qc-select__trigger {
  min-height: var(--qc-height-sm);
  font-size: var(--qc-text-xs);
}
.qc-select--md .qc-select__trigger {
  min-height: var(--qc-height-md);
  font-size: var(--qc-text-sm);
}
.qc-select--lg .qc-select__trigger {
  min-height: var(--qc-height-lg);
  font-size: var(--qc-text-md);
}

.qc-select:not(.is-disabled):hover .qc-select__trigger {
  border-color: var(--qc-gray-400);
}

.qc-select.is-open .qc-select__trigger,
.qc-select__trigger:focus-visible {
  border-color: var(--qc-primary);
  box-shadow: var(--qc-focus-ring);
}

.qc-select--status-error .qc-select__trigger {
  border-color: var(--qc-danger);
}

.qc-select.is-disabled .qc-select__trigger {
  background-color: var(--qc-bg-muted);
  border-color: var(--qc-border);
  opacity: 0.7;
  cursor: not-allowed;
}

.qc-select__value {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
}

.qc-select__single {
  color: var(--qc-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.qc-select__placeholder {
  color: var(--qc-text-muted);
}

.qc-select__tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 1px 6px;
  border-radius: var(--qc-radius-sm);
  background-color: var(--qc-bg-muted);
  color: var(--qc-text);
  font-size: var(--qc-text-xs);
  line-height: 1.4;
}

.qc-select__tag-close {
  display: inline-flex;
  align-items: center;
  padding: 0;
  border: none;
  background: transparent;
  color: var(--qc-text-muted);
  cursor: pointer;
}

.qc-select__tag-close:hover {
  color: var(--qc-text);
}

.qc-select__clear,
.qc-select__arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--qc-text-muted);
  flex-shrink: 0;
}

.qc-select__clear {
  border: none;
  background: transparent;
  padding: 2px;
  border-radius: var(--qc-radius-sm);
  cursor: pointer;
}

.qc-select__clear:hover {
  color: var(--qc-text);
  background-color: var(--qc-bg-muted);
}

.qc-select__arrow {
  transition: transform var(--qc-transition-fast);
}

.qc-select.is-open .qc-select__arrow {
  transform: rotate(180deg);
}

.qc-select__dropdown {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  z-index: var(--qc-z-dropdown);
  background-color: var(--qc-bg-elevated);
  border: 1px solid var(--qc-border);
  border-radius: var(--qc-radius-md);
  box-shadow: var(--qc-shadow-md);
  overflow: hidden;
  animation: qc-fade-in 120ms ease-out;
}

.qc-select__search {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-bottom: 1px solid var(--qc-border);
  color: var(--qc-text-muted);
}

.qc-select__search-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  color: var(--qc-text);
  font-size: var(--qc-text-sm);
}

.qc-select__list {
  list-style: none;
  margin: 0;
  padding: 4px;
  max-height: 220px;
  overflow-y: auto;
}

.qc-select__option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  border-radius: var(--qc-radius-sm);
  font-size: var(--qc-text-sm);
  color: var(--qc-text);
  cursor: pointer;
  transition: background-color var(--qc-transition-fast), color var(--qc-transition-fast);
}

.qc-select__option.is-active,
.qc-select__option:not(.is-disabled):hover {
  background-color: var(--qc-bg-muted);
}

.qc-select__option.is-selected {
  color: var(--qc-primary);
  font-weight: 500;
  background-color: var(--qc-primary-soft);
}

.qc-select__option.is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.qc-select__empty {
  padding: 12px;
  text-align: center;
  font-size: var(--qc-text-xs);
  color: var(--qc-text-muted);
}
</style>
