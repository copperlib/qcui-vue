<script setup lang="ts">
import { computed, toRef, watch } from 'vue'
import { useEscapeKey } from '../../composables/useEscapeKey'
import { useScrollLock } from '../../composables/useScrollLock'
import { useLocale } from '../../locale'
import QCButton, { type QCButtonVariant } from '../button/QCButton.vue'
import QCIcon from '../icon/QCIcon.vue'

defineOptions({ name: 'QCModal' })

const props = withDefaults(
  defineProps<{
    modelValue?: boolean
    title?: string
    width?: string | number
    closable?: boolean
    maskClosable?: boolean
    closeOnEsc?: boolean
    centered?: boolean
    showFooter?: boolean
    confirmText?: string
    cancelText?: string
    confirmLoading?: boolean
    confirmVariant?: QCButtonVariant
    teleport?: string | false
  }>(),
  {
    modelValue: false,
    width: '480px',
    closable: true,
    maskClosable: true,
    closeOnEsc: true,
    centered: true,
    showFooter: true,
    confirmLoading: false,
    confirmVariant: 'primary',
    teleport: 'body',
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'confirm'): void
  (e: 'cancel'): void
  (e: 'open'): void
  (e: 'close'): void
}>()

const { t } = useLocale()
const resolvedConfirmText = computed(() =>
  props.confirmText !== undefined ? props.confirmText : t('modal.confirm'),
)
const resolvedCancelText = computed(() =>
  props.cancelText !== undefined ? props.cancelText : t('modal.cancel'),
)

const isOpen = toRef(props, 'modelValue')

useScrollLock(isOpen)
useEscapeKey(
  computed(() => props.modelValue && props.closeOnEsc),
  () => handleCancel(),
)

watch(
  () => props.modelValue,
  (val) => {
    if (val) emit('open')
    else emit('close')
  },
)

const dialogStyle = computed(() => ({
  width: typeof props.width === 'number' ? `${props.width}px` : props.width,
}))

function close() {
  emit('update:modelValue', false)
}

function handleCancel() {
  emit('cancel')
  close()
}

function handleMaskClick() {
  if (props.maskClosable) {
    handleCancel()
  }
}

function handleConfirm() {
  emit('confirm')
}
</script>

<template>
  <Teleport :to="teleport === false ? 'body' : teleport" :disabled="teleport === false">
    <div
      v-if="modelValue"
      class="qc-modal-backdrop"
      :class="{ 'is-centered': centered }"
      @mousedown.self="handleMaskClick"
    >
      <div
        role="dialog"
        aria-modal="true"
        :aria-label="title || t('modal.dialog')"
        class="qc-modal"
        :style="dialogStyle"
      >
        <div v-if="title || $slots.header || closable" class="qc-modal__header">
          <div class="qc-modal__title">
            <slot name="header">{{ title }}</slot>
          </div>
          <button
            v-if="closable"
            type="button"
            class="qc-modal__close"
            :aria-label="t('modal.close')"
            @click="handleCancel"
          >
            <QCIcon name="close" :size="16" />
          </button>
        </div>

        <div class="qc-modal__body">
          <slot />
        </div>

        <div v-if="showFooter || $slots.footer" class="qc-modal__footer">
          <slot name="footer">
            <QCButton variant="outline" @click="handleCancel">{{ resolvedCancelText }}</QCButton>
            <QCButton :variant="confirmVariant" :loading="confirmLoading" @click="handleConfirm">
              {{ resolvedConfirmText }}
            </QCButton>
          </slot>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style>
.qc-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: var(--qc-z-modal);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 48px 16px;
  background-color: var(--qc-overlay);
  overflow-y: auto;
  animation: qc-fade-in 150ms ease-out;
}

.qc-modal-backdrop.is-centered {
  align-items: center;
  padding: 16px;
}

.qc-modal {
  max-width: 100%;
  background-color: var(--qc-bg-elevated);
  color: var(--qc-text);
  border: 1px solid var(--qc-border);
  border-radius: var(--qc-radius-lg);
  box-shadow: var(--qc-shadow-lg);
  font-family: var(--qc-font-sans);
  overflow: hidden;
  animation: qc-scale-in 150ms ease-out;
}

.qc-modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--qc-border);
}

.qc-modal__title {
  font-size: var(--qc-text-lg);
  font-weight: 600;
  color: var(--qc-text);
}

.qc-modal__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: var(--qc-radius-md);
  background: transparent;
  color: var(--qc-text-muted);
  cursor: pointer;
}

.qc-modal__close:hover {
  background-color: var(--qc-bg-muted);
  color: var(--qc-text);
}

.qc-modal__body {
  padding: 18px;
  font-size: var(--qc-text-sm);
  color: var(--qc-text-secondary);
  line-height: 1.55;
}

.qc-modal__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--qc-space-2);
  padding: 12px 18px;
  border-top: 1px solid var(--qc-border);
  background-color: var(--qc-bg-subtle);
}
</style>
