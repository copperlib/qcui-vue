<script setup lang="ts">
import { inject } from 'vue'
import { BREADCRUMB_KEY } from './context'

defineOptions({ name: 'QCBreadcrumbItem' })

withDefaults(
  defineProps<{
    href?: string
    disabled?: boolean
  }>(),
  {
    disabled: false,
  },
)

const ctx = inject(BREADCRUMB_KEY, null)
</script>

<template>
  <li class="qc-breadcrumb-item" :class="{ 'is-disabled': disabled }">
    <a
      v-if="href && !disabled"
      :href="href"
      class="qc-breadcrumb-item__link"
    >
      <slot />
    </a>
    <span v-else class="qc-breadcrumb-item__text">
      <slot />
    </span>
    <span class="qc-breadcrumb-item__separator" aria-hidden="true">
      {{ ctx?.separator.value ?? '/' }}
    </span>
  </li>
</template>

<style>
.qc-breadcrumb-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--qc-text-muted);
}

.qc-breadcrumb-item__link {
  color: var(--qc-text-secondary);
  text-decoration: none;
  transition: color var(--qc-transition-fast);
}

.qc-breadcrumb-item__link:hover {
  color: var(--qc-primary);
}

.qc-breadcrumb-item__text {
  color: var(--qc-text-secondary);
}

.qc-breadcrumb-item:last-child .qc-breadcrumb-item__text,
.qc-breadcrumb-item:last-child .qc-breadcrumb-item__link {
  color: var(--qc-text);
  font-weight: 500;
}

.qc-breadcrumb-item:last-child .qc-breadcrumb-item__separator {
  display: none;
}

.qc-breadcrumb-item.is-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.qc-breadcrumb-item__separator {
  color: var(--qc-text-muted);
  user-select: none;
}
</style>
