<script setup lang="ts">
import { computed, inject } from 'vue'
import QCIcon from '../icon/QCIcon.vue'
import { COLLAPSE_KEY, type QCCollapseKey } from './context'

defineOptions({ name: 'QCCollapseItem' })

const props = withDefaults(
  defineProps<{
    name: QCCollapseKey
    title?: string
    disabled?: boolean
  }>(),
  {
    disabled: false,
  },
)

const collapse = inject(COLLAPSE_KEY, null)

const isOpen = computed(() => Boolean(collapse?.activeNames.value.includes(props.name)))

function toggle() {
  if (props.disabled) return
  collapse?.toggleItem(props.name)
}
</script>

<template>
  <div class="qc-collapse-item" :class="{ 'is-open': isOpen, 'is-disabled': disabled }">
    <button
      type="button"
      class="qc-collapse-item__header"
      :aria-expanded="isOpen"
      :disabled="disabled"
      @click="toggle"
    >
      <span class="qc-collapse-item__title">
        <slot name="title">{{ title }}</slot>
      </span>
      <QCIcon name="chevron-right" :size="14" class="qc-collapse-item__arrow" />
    </button>

    <div v-show="isOpen" class="qc-collapse-item__body">
      <div class="qc-collapse-item__content">
        <slot />
      </div>
    </div>
  </div>
</template>

<style>
.qc-collapse-item {
  border-bottom: 1px solid var(--qc-border);
}

.qc-collapse-item:last-child {
  border-bottom: none;
}

.qc-collapse-item__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 11px 14px;
  border: none;
  background-color: transparent;
  color: var(--qc-text);
  font-family: inherit;
  font-size: var(--qc-text-sm);
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--qc-transition-fast);
}

.qc-collapse-item__header:hover:not(:disabled) {
  background-color: var(--qc-bg-subtle);
}

.qc-collapse-item.is-disabled .qc-collapse-item__header {
  opacity: 0.5;
  cursor: not-allowed;
}

.qc-collapse-item__arrow {
  color: var(--qc-text-muted);
  transition: transform var(--qc-transition-fast);
}

.qc-collapse-item.is-open .qc-collapse-item__arrow {
  transform: rotate(90deg);
}

.qc-collapse-item__content {
  padding: 0 14px 14px;
  font-size: var(--qc-text-sm);
  color: var(--qc-text-secondary);
  line-height: 1.5;
}
</style>
