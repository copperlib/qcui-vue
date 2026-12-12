<script setup lang="ts">
import { ref } from 'vue'
import type { QCIconName } from '../../src/main'

const loading = ref(false)
const iconNames: QCIconName[] = [
  'check',
  'close',
  'plus',
  'minus',
  'search',
  'chevron-down',
  'chevron-right',
  'info',
  'success',
  'warning',
  'error',
  'eye',
  'copy',
  'trash',
  'edit',
  'calendar',
  'clock',
  'upload',
  'download',
  'menu',
  'user',
  'settings',
  'star',
  'heart',
  'sun',
  'moon',
]

function triggerLoading() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 1200)
}
</script>

<template>
  <div class="demo-stack">
    <QCCard title="Buttons & Button Group" subtitle="Variants, sizes, shapes, and loading states">
      <QCSpace direction="vertical" align="start" size="md" fill>
        <QCSpace wrap>
          <QCButton variant="primary">Primary</QCButton>
          <QCButton variant="secondary">Secondary</QCButton>
          <QCButton variant="outline">Outline</QCButton>
          <QCButton variant="ghost">Ghost</QCButton>
          <QCButton variant="danger">Danger</QCButton>
          <QCButton variant="link">Link</QCButton>
        </QCSpace>

        <QCSpace wrap>
          <QCButton size="sm">Small</QCButton>
          <QCButton size="md">Medium</QCButton>
          <QCButton size="lg">Large</QCButton>
          <QCButton round variant="outline">Rounded</QCButton>
          <QCButton circle variant="secondary" aria-label="Search">
            <QCIcon name="search" />
          </QCButton>
          <QCButton :loading="loading" @click="triggerLoading">
            {{ loading ? 'Saving...' : 'Click to Load' }}
          </QCButton>
          <QCButton disabled>Disabled</QCButton>
        </QCSpace>

        <QCButtonGroup size="sm">
          <QCButton variant="outline">Day</QCButton>
          <QCButton variant="outline">Week</QCButton>
          <QCButton variant="outline">Month</QCButton>
        </QCButtonGroup>
      </QCSpace>
    </QCCard>

    <QCCard title="Icons" subtitle="Built-in crisp 24px SVG stroke icons">
      <div class="demo-icon-grid">
        <div v-for="name in iconNames" :key="name" class="demo-icon-cell">
          <QCIcon :name="name" :size="20" />
          <span>{{ name }}</span>
        </div>
      </div>
    </QCCard>

    <QCCard title="Card, Divider & Space" subtitle="Layout containers and separators">
      <p style="margin: 0">Compact card content with a divider below.</p>
      <QCDivider>Section</QCDivider>
      <QCSpace>
        <span>Left</span>
        <QCDivider direction="vertical" />
        <span>Middle</span>
        <QCDivider direction="vertical" dashed />
        <span>Right</span>
      </QCSpace>
      <template #footer>
        <QCSpace justify="end" fill>
          <QCButton size="sm" variant="ghost">Cancel</QCButton>
          <QCButton size="sm">Apply</QCButton>
        </QCSpace>
      </template>
    </QCCard>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.demo-icon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(105px, 1fr));
  gap: 10px;
}

.demo-icon-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 10px 6px;
  border: 1px solid var(--qc-border);
  border-radius: var(--qc-radius-md);
  font-size: 11px;
  color: var(--qc-text-secondary);
}
</style>
