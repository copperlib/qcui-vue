<script setup lang="ts">
import { computed, provide } from 'vue'
import { useLocale } from '../../locale'
import QCBreadcrumbItem from './QCBreadcrumbItem.vue'
import { BREADCRUMB_KEY, type QCBreadcrumbItemData } from './context'

defineOptions({ name: 'QCBreadcrumb' })

const props = withDefaults(
  defineProps<{
    separator?: string
    items?: QCBreadcrumbItemData[]
  }>(),
  {
    separator: '/',
  },
)

const { t } = useLocale()

provide(BREADCRUMB_KEY, {
  separator: computed(() => props.separator),
})
</script>

<template>
  <nav :aria-label="t('breadcrumb.ariaLabel')" class="qc-breadcrumb">
    <ol class="qc-breadcrumb__list">
      <template v-if="items && items.length > 0">
        <QCBreadcrumbItem
          v-for="(item, idx) in items"
          :key="idx"
          :href="item.href"
          :disabled="item.disabled"
        >
          {{ item.label }}
        </QCBreadcrumbItem>
      </template>
      <slot v-else />
    </ol>
  </nav>
</template>

<style>
.qc-breadcrumb {
  font-family: var(--qc-font-sans);
  font-size: var(--qc-text-sm);
}

.qc-breadcrumb__list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 6px;
}
</style>
