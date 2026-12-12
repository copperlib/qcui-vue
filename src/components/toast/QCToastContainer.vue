<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import { useLocale } from '../../locale'
import QCIcon, { type QCIconName } from '../icon/QCIcon.vue'
import {
  registerToastContainer,
  toast,
  toastState,
  unregisterToastContainer,
  type QCToastPosition,
  type QCToastType,
} from './toast'

defineOptions({ name: 'QCToastContainer' })

const props = withDefaults(
  defineProps<{
    position?: QCToastPosition
    managed?: boolean
  }>(),
  {
    managed: false,
  },
)

const { t } = useLocale()

onMounted(() => {
  if (props.position) {
    toastState.position = props.position
  }
  if (!props.managed) {
    registerToastContainer()
  }
})

onBeforeUnmount(() => {
  if (!props.managed) {
    unregisterToastContainer()
  }
})

function iconFor(type: QCToastType): QCIconName {
  if (type === 'success') return 'success'
  if (type === 'warning') return 'warning'
  if (type === 'danger') return 'error'
  return 'info'
}
</script>

<template>
  <div
    class="qc-toast-container"
    :class="`qc-toast-container--${position ?? toastState.position}`"
    aria-live="polite"
  >
    <div
      v-for="item in toastState.items"
      :key="item.id"
      role="status"
      class="qc-toast"
      :class="`qc-toast--${item.type}`"
    >
      <span class="qc-toast__icon">
        <QCIcon :name="iconFor(item.type)" :size="18" />
      </span>
      <div class="qc-toast__body">
        <div v-if="item.title" class="qc-toast__title">{{ item.title }}</div>
        <div class="qc-toast__message">{{ item.message }}</div>
      </div>
      <button
        v-if="item.closable"
        type="button"
        class="qc-toast__close"
        :aria-label="t('toast.dismiss')"
        @click="toast.dismiss(item.id)"
      >
        <QCIcon name="close" :size="14" />
      </button>
    </div>
  </div>
</template>

<style>
.qc-toast-container {
  position: fixed;
  z-index: var(--qc-z-toast);
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 380px;
  width: calc(100vw - 32px);
  pointer-events: none;
  font-family: var(--qc-font-sans);
}

.qc-toast-container--top-right {
  top: 16px;
  right: 16px;
}
.qc-toast-container--top-center {
  top: 16px;
  left: 50%;
  transform: translateX(-50%);
}
.qc-toast-container--top-left {
  top: 16px;
  left: 16px;
}
.qc-toast-container--bottom-right {
  bottom: 16px;
  right: 16px;
}
.qc-toast-container--bottom-center {
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
}
.qc-toast-container--bottom-left {
  bottom: 16px;
  left: 16px;
}

.qc-toast {
  pointer-events: auto;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 11px 14px;
  border-radius: var(--qc-radius-md);
  background-color: var(--qc-bg-elevated);
  border: 1px solid var(--qc-border);
  box-shadow: var(--qc-shadow-lg);
  color: var(--qc-text);
  animation: qc-fade-in 150ms ease-out;
}

.qc-toast--info .qc-toast__icon {
  color: var(--qc-info);
}
.qc-toast--success .qc-toast__icon {
  color: var(--qc-success);
}
.qc-toast--warning .qc-toast__icon {
  color: var(--qc-warning);
}
.qc-toast--danger .qc-toast__icon {
  color: var(--qc-danger);
}

.qc-toast__icon {
  display: inline-flex;
  align-items: center;
  margin-top: 1px;
  flex-shrink: 0;
}

.qc-toast__body {
  flex: 1;
  min-width: 0;
}

.qc-toast__title {
  font-size: var(--qc-text-sm);
  font-weight: 600;
  color: var(--qc-text);
}

.qc-toast__message {
  font-size: var(--qc-text-sm);
  color: var(--qc-text-secondary);
  line-height: 1.4;
}

.qc-toast__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px;
  border: none;
  background: transparent;
  color: var(--qc-text-muted);
  border-radius: var(--qc-radius-sm);
  cursor: pointer;
}

.qc-toast__close:hover {
  color: var(--qc-text);
  background-color: var(--qc-bg-muted);
}
</style>
