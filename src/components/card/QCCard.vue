<script setup lang="ts">
import { useSlots } from 'vue'

defineOptions({ name: 'QCCard' })

withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    shadow?: 'never' | 'hover' | 'always'
    bordered?: boolean
    padding?: 'none' | 'sm' | 'md' | 'lg'
    hoverable?: boolean
  }>(),
  {
    shadow: 'never',
    bordered: true,
    padding: 'md',
    hoverable: false,
  },
)

const slots = useSlots()
</script>

<template>
  <div
    class="qc-card"
    :class="[
      `qc-card--shadow-${shadow}`,
      `qc-card--pad-${padding}`,
      {
        'is-bordered': bordered,
        'is-hoverable': hoverable,
      },
    ]"
  >
    <div v-if="title || subtitle || slots.header || slots.extra" class="qc-card__header">
      <div class="qc-card__header-main">
        <slot name="header">
          <div v-if="title" class="qc-card__title">{{ title }}</div>
          <div v-if="subtitle" class="qc-card__subtitle">{{ subtitle }}</div>
        </slot>
      </div>
      <div v-if="slots.extra" class="qc-card__extra">
        <slot name="extra" />
      </div>
    </div>

    <div class="qc-card__body">
      <slot />
    </div>

    <div v-if="slots.footer" class="qc-card__footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<style>
.qc-card {
  background-color: var(--qc-bg-elevated);
  color: var(--qc-text);
  border-radius: var(--qc-radius-lg);
  font-family: var(--qc-font-sans);
  overflow: hidden;
  transition:
    box-shadow var(--qc-transition-base),
    border-color var(--qc-transition-base),
    transform var(--qc-transition-base);
}

.qc-card.is-bordered {
  border: 1px solid var(--qc-border);
}

.qc-card--shadow-always {
  box-shadow: var(--qc-shadow-md);
}

.qc-card--shadow-hover:hover,
.qc-card.is-hoverable:hover {
  box-shadow: var(--qc-shadow-md);
}

.qc-card.is-hoverable:hover {
  border-color: var(--qc-border-strong);
}

.qc-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--qc-space-3);
  border-bottom: 1px solid var(--qc-border);
}

.qc-card__header-main {
  min-width: 0;
}

.qc-card__title {
  font-size: var(--qc-text-md);
  font-weight: 600;
  color: var(--qc-text);
  line-height: 1.4;
}

.qc-card__subtitle {
  margin-top: 2px;
  font-size: var(--qc-text-xs);
  color: var(--qc-text-muted);
}

.qc-card__extra {
  display: flex;
  align-items: center;
  gap: var(--qc-space-2);
  flex-shrink: 0;
}

.qc-card__footer {
  border-top: 1px solid var(--qc-border);
  background-color: var(--qc-bg-subtle);
}

.qc-card--pad-none .qc-card__body {
  padding: 0;
}
.qc-card--pad-none .qc-card__header,
.qc-card--pad-none .qc-card__footer {
  padding: var(--qc-space-3) var(--qc-space-4);
}

.qc-card--pad-sm .qc-card__header,
.qc-card--pad-sm .qc-card__body,
.qc-card--pad-sm .qc-card__footer {
  padding: var(--qc-space-2) var(--qc-space-3);
}

.qc-card--pad-md .qc-card__header,
.qc-card--pad-md .qc-card__body,
.qc-card--pad-md .qc-card__footer {
  padding: var(--qc-space-3) var(--qc-space-4);
}

.qc-card--pad-lg .qc-card__header,
.qc-card--pad-lg .qc-card__body,
.qc-card--pad-lg .qc-card__footer {
  padding: var(--qc-space-4) var(--qc-space-6);
}
</style>
