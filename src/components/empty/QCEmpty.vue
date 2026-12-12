<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '../../locale'
import type { QCSize } from '../../utils/types'
import QCIcon from '../icon/QCIcon.vue'

defineOptions({ name: 'QCEmpty' })

const props = withDefaults(
  defineProps<{
    title?: string
    description?: string
    size?: QCSize
  }>(),
  {
    size: 'md',
  },
)

const { t } = useLocale()
const resolvedTitle = computed(() => (props.title !== undefined ? props.title : t('empty.title')))
</script>

<template>
  <div class="qc-empty" :class="`qc-empty--${size}`">
    <div class="qc-empty__icon">
      <slot name="icon">
        <QCIcon name="inbox" :size="size === 'sm' ? 28 : size === 'lg' ? 48 : 36" />
      </slot>
    </div>
    <div v-if="resolvedTitle" class="qc-empty__title">{{ resolvedTitle }}</div>
    <div v-if="description" class="qc-empty__description">{{ description }}</div>
    <div v-if="$slots.default" class="qc-empty__actions">
      <slot />
    </div>
  </div>
</template>

<style>
.qc-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: var(--qc-space-6) var(--qc-space-4);
  font-family: var(--qc-font-sans);
  color: var(--qc-text-muted);
}

.qc-empty--sm {
  padding: var(--qc-space-4) var(--qc-space-3);
}

.qc-empty__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background-color: var(--qc-bg-muted);
  color: var(--qc-text-muted);
  margin-bottom: var(--qc-space-3);
}

.qc-empty--sm .qc-empty__icon {
  width: 42px;
  height: 42px;
}

.qc-empty__title {
  font-size: var(--qc-text-md);
  font-weight: 600;
  color: var(--qc-text);
}

.qc-empty__description {
  margin-top: 4px;
  font-size: var(--qc-text-sm);
  color: var(--qc-text-muted);
  max-width: 340px;
}

.qc-empty__actions {
  margin-top: var(--qc-space-3);
}
</style>
