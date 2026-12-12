<script setup lang="ts">
import { computed, inject } from 'vue'
import type { QCSize } from '../../utils/types'
import { FORM_ITEM_KEY } from '../form/context'
import QCIcon from '../icon/QCIcon.vue'

defineOptions({ name: 'QCSwitch' })

export type QCSwitchValue = boolean | string | number

const props = withDefaults(
  defineProps<{
    modelValue?: QCSwitchValue
    activeValue?: QCSwitchValue
    inactiveValue?: QCSwitchValue
    activeText?: string
    inactiveText?: string
    disabled?: boolean
    loading?: boolean
    size?: QCSize
  }>(),
  {
    modelValue: false,
    activeValue: true,
    inactiveValue: false,
    disabled: false,
    loading: false,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: QCSwitchValue): void
  (e: 'change', value: QCSwitchValue): void
}>()

const formItem = inject(FORM_ITEM_KEY, null)

const resolvedSize = computed<QCSize>(() => props.size ?? formItem?.value.size ?? 'md')
const resolvedDisabled = computed(
  () => props.disabled || props.loading || Boolean(formItem?.value.disabled),
)
const isChecked = computed(() => props.modelValue === props.activeValue)

function toggle() {
  if (resolvedDisabled.value) return
  const next = isChecked.value ? props.inactiveValue : props.activeValue
  emit('update:modelValue', next)
  emit('change', next)
  formItem?.value.onChange()
}
</script>

<template>
  <button
    type="button"
    role="switch"
    :aria-checked="isChecked"
    :disabled="resolvedDisabled"
    class="qc-switch"
    :class="[
      `qc-switch--${resolvedSize}`,
      {
        'is-checked': isChecked,
        'is-disabled': resolvedDisabled,
        'is-loading': loading,
      },
    ]"
    @click="toggle"
  >
    <span v-if="inactiveText && !isChecked" class="qc-switch__label qc-switch__label--left">
      {{ inactiveText }}
    </span>
    <span class="qc-switch__track">
      <span class="qc-switch__thumb">
        <QCIcon v-if="loading" name="loader" :size="10" spin />
      </span>
    </span>
    <span v-if="activeText && isChecked" class="qc-switch__label qc-switch__label--right">
      {{ activeText }}
    </span>
  </button>
</template>

<style>
.qc-switch {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  font-family: var(--qc-font-sans);
  color: var(--qc-text);
  vertical-align: middle;
}

.qc-switch:focus-visible .qc-switch__track {
  box-shadow: var(--qc-focus-ring);
}

.qc-switch.is-disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.qc-switch__track {
  position: relative;
  display: inline-flex;
  align-items: center;
  border-radius: var(--qc-radius-full);
  background-color: var(--qc-gray-300);
  transition: background-color var(--qc-transition-base), box-shadow var(--qc-transition-fast);
}

:root[data-qc-theme='dark'] .qc-switch__track,
.qc-dark .qc-switch__track {
  background-color: var(--qc-gray-600);
}

.qc-switch.is-checked .qc-switch__track {
  background-color: var(--qc-primary);
}

.qc-switch__thumb {
  position: absolute;
  left: 2px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
  border-radius: 50%;
  color: var(--qc-primary);
  box-shadow: var(--qc-shadow-sm);
  transition: transform var(--qc-transition-base);
}

.qc-switch--sm .qc-switch__track {
  width: 30px;
  height: 16px;
}
.qc-switch--sm .qc-switch__thumb {
  width: 12px;
  height: 12px;
}
.qc-switch--sm.is-checked .qc-switch__thumb {
  transform: translateX(14px);
}

.qc-switch--md .qc-switch__track {
  width: 38px;
  height: 22px;
}
.qc-switch--md .qc-switch__thumb {
  width: 18px;
  height: 18px;
}
.qc-switch--md.is-checked .qc-switch__thumb {
  transform: translateX(16px);
}

.qc-switch--lg .qc-switch__track {
  width: 46px;
  height: 26px;
}
.qc-switch--lg .qc-switch__thumb {
  width: 22px;
  height: 22px;
}
.qc-switch--lg.is-checked .qc-switch__thumb {
  transform: translateX(20px);
}

.qc-switch__label {
  font-size: var(--qc-text-sm);
  color: var(--qc-text-secondary);
}
</style>
