<script setup lang="ts">
import { computed, toRef, watch } from 'vue'
import { useEscapeKey } from '../../composables/useEscapeKey'
import { useScrollLock } from '../../composables/useScrollLock'
import { useLocale } from '../../locale'
import type { QCDrawerPlacement } from '../../utils/types'
import QCIcon from '../icon/QCIcon.vue'

defineOptions({ name: 'QCDrawer' })

const props = withDefaults(
  defineProps<{
    modelValue?: boolean
    title?: string
    placement?: QCDrawerPlacement
    size?: string | number
    closable?: boolean
    maskClosable?: boolean
    closeOnEsc?: boolean
    teleport?: string | false
  }>(),
  {
    modelValue: false,
    placement: 'right',
    size: '380px',
    closable: true,
    maskClosable: true,
    closeOnEsc: true,
    teleport: 'body',
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'open'): void
  (e: 'close'): void
}>()

const { t } = useLocale()
const isOpen = toRef(props, 'modelValue')

useScrollLock(isOpen)
useEscapeKey(
  computed(() => props.modelValue && props.closeOnEsc),
  () => close(),
)

watch(
  () => props.modelValue,
  (val) => {
    if (val) emit('open')
    else emit('close')
  },
)

const panelStyle = computed(() => {
  const val = typeof props.size === 'number' ? `${props.size}px` : props.size
  if (props.placement === 'left' || props.placement === 'right') {
    return { width: val, maxWidth: '100vw' }
  }
  return { height: val, maxHeight: '100vh' }
})

function close() {
  emit('update:modelValue', false)
}

function handleMaskClick() {
  if (props.maskClosable) close()
}
</script>

<template>
  <Teleport :to="teleport === false ? 'body' : teleport" :disabled="teleport === false">
    <div
      v-if="modelValue"
      class="qc-drawer-backdrop"
      :class="`qc-drawer-backdrop--${placement}`"
      @mousedown.self="handleMaskClick"
    >
      <div
        role="dialog"
        aria-modal="true"
        :aria-label="title || t('drawer.drawer')"
        class="qc-drawer"
        :class="`qc-drawer--${placement}`"
        :style="panelStyle"
      >
        <div v-if="title || $slots.header || closable" class="qc-drawer__header">
          <div class="qc-drawer__title">
            <slot name="header">{{ title }}</slot>
          </div>
          <button
            v-if="closable"
            type="button"
            class="qc-drawer__close"
            :aria-label="t('drawer.close')"
            @click="close"
          >
            <QCIcon name="close" :size="16" />
          </button>
        </div>

        <div class="qc-drawer__body">
          <slot />
        </div>

        <div v-if="$slots.footer" class="qc-drawer__footer">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style>
.qc-drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: var(--qc-z-drawer);
  display: flex;
  background-color: var(--qc-overlay);
  animation: qc-fade-in 150ms ease-out;
}

.qc-drawer-backdrop--right {
  justify-content: flex-end;
}
.qc-drawer-backdrop--left {
  justify-content: flex-start;
}
.qc-drawer-backdrop--top {
  align-items: flex-start;
}
.qc-drawer-backdrop--bottom {
  align-items: flex-end;
}

.qc-drawer {
  display: flex;
  flex-direction: column;
  background-color: var(--qc-bg-elevated);
  color: var(--qc-text);
  box-shadow: var(--qc-shadow-lg);
  font-family: var(--qc-font-sans);
}

.qc-drawer--left,
.qc-drawer--right {
  height: 100%;
}

.qc-drawer--top,
.qc-drawer--bottom {
  width: 100%;
}

.qc-drawer__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
  border-bottom: 1px solid var(--qc-border);
}

.qc-drawer__title {
  font-size: var(--qc-text-lg);
  font-weight: 600;
}

.qc-drawer__close {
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

.qc-drawer__close:hover {
  background-color: var(--qc-bg-muted);
  color: var(--qc-text);
}

.qc-drawer__body {
  flex: 1;
  overflow-y: auto;
  padding: 18px;
  font-size: var(--qc-text-sm);
  color: var(--qc-text-secondary);
}

.qc-drawer__footer {
  padding: 12px 18px;
  border-top: 1px solid var(--qc-border);
  background-color: var(--qc-bg-subtle);
}
</style>
