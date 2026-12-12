<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLocale } from '../../locale'
import QCIcon, { type QCIconName } from '../icon/QCIcon.vue'

defineOptions({ name: 'QCAlert' })

const props = withDefaults(
  defineProps<{
    type?: 'info' | 'success' | 'warning' | 'danger'
    title?: string
    description?: string
    closable?: boolean
    showIcon?: boolean
    bordered?: boolean
  }>(),
  {
    type: 'info',
    closable: false,
    showIcon: true,
    bordered: true,
  },
)

const emit = defineEmits<{
  (e: 'close'): void
}>()

const { t } = useLocale()
const visible = ref(true)

const iconName = computed<QCIconName>(() => {
  if (props.type === 'success') return 'success'
  if (props.type === 'warning') return 'warning'
  if (props.type === 'danger') return 'error'
  return 'info'
})

function handleClose() {
  visible.value = false
  emit('close')
}
</script>

<template>
  <div
    v-if="visible"
    role="alert"
    class="qc-alert"
    :class="[`qc-alert--${type}`, { 'is-bordered': bordered }]"
  >
    <span v-if="showIcon" class="qc-alert__icon">
      <slot name="icon">
        <QCIcon :name="iconName" :size="18" />
      </slot>
    </span>

    <div class="qc-alert__content">
      <div v-if="title || $slots.title" class="qc-alert__title">
        <slot name="title">{{ title }}</slot>
      </div>
      <div v-if="description || $slots.default" class="qc-alert__description">
        <slot>{{ description }}</slot>
      </div>
    </div>

    <button
      v-if="closable"
      type="button"
      class="qc-alert__close"
      :aria-label="t('alert.close')"
      @click="handleClose"
    >
      <QCIcon name="close" :size="14" />
    </button>
  </div>
</template>

<style>
.qc-alert {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 14px;
  border-radius: var(--qc-radius-md);
  font-family: var(--qc-font-sans);
  border: 1px solid transparent;
}

.qc-alert--info {
  background-color: var(--qc-info-soft);
  color: var(--qc-info);
}
.qc-alert--info.is-bordered {
  border-color: var(--qc-info-border);
}

.qc-alert--success {
  background-color: var(--qc-success-soft);
  color: var(--qc-success);
}
.qc-alert--success.is-bordered {
  border-color: var(--qc-success-border);
}

.qc-alert--warning {
  background-color: var(--qc-warning-soft);
  color: var(--qc-warning);
}
.qc-alert--warning.is-bordered {
  border-color: var(--qc-warning-border);
}

.qc-alert--danger {
  background-color: var(--qc-danger-soft);
  color: var(--qc-danger);
}
.qc-alert--danger.is-bordered {
  border-color: var(--qc-danger-border);
}

.qc-alert__icon {
  display: inline-flex;
  align-items: center;
  margin-top: 1px;
  flex-shrink: 0;
}

.qc-alert__content {
  flex: 1;
  min-width: 0;
}

.qc-alert__title {
  font-size: var(--qc-text-sm);
  font-weight: 600;
  color: var(--qc-text);
  line-height: 1.4;
}

.qc-alert__description {
  font-size: var(--qc-text-sm);
  color: var(--qc-text-secondary);
  line-height: 1.45;
  margin-top: 2px;
}

.qc-alert__close {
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

.qc-alert__close:hover {
  color: var(--qc-text);
  background-color: rgba(0, 0, 0, 0.06);
}
</style>
