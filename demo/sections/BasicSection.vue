<script setup lang="ts">
import { ref } from 'vue'
import type { QCIconName } from '../../src/main'
import { useDemoI18n } from '../i18n'

const { dm } = useDemoI18n()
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
    <QCCard :title="dm.gallery.basic.buttonsTitle" :subtitle="dm.gallery.basic.buttonsSub">
      <QCSpace direction="vertical" align="start" size="md" fill>
        <QCSpace wrap>
          <QCButton variant="primary">{{ dm.gallery.basic.primary }}</QCButton>
          <QCButton variant="secondary">{{ dm.gallery.basic.secondary }}</QCButton>
          <QCButton variant="outline">{{ dm.gallery.basic.outline }}</QCButton>
          <QCButton variant="ghost">{{ dm.gallery.basic.ghost }}</QCButton>
          <QCButton variant="danger">{{ dm.gallery.basic.danger }}</QCButton>
          <QCButton variant="link">{{ dm.gallery.basic.link }}</QCButton>
        </QCSpace>

        <QCSpace wrap>
          <QCButton size="sm">{{ dm.gallery.basic.small }}</QCButton>
          <QCButton size="md">{{ dm.gallery.basic.medium }}</QCButton>
          <QCButton size="lg">{{ dm.gallery.basic.large }}</QCButton>
          <QCButton round variant="outline">{{ dm.gallery.basic.rounded }}</QCButton>
          <QCButton circle variant="secondary" aria-label="Search">
            <QCIcon name="search" />
          </QCButton>
          <QCButton :loading="loading" @click="triggerLoading">
            {{ loading ? dm.gallery.basic.saving : dm.gallery.basic.clickToLoad }}
          </QCButton>
          <QCButton disabled>{{ dm.gallery.basic.disabled }}</QCButton>
        </QCSpace>

        <QCButtonGroup size="sm">
          <QCButton variant="outline">{{ dm.gallery.basic.day }}</QCButton>
          <QCButton variant="outline">{{ dm.gallery.basic.week }}</QCButton>
          <QCButton variant="outline">{{ dm.gallery.basic.month }}</QCButton>
        </QCButtonGroup>
      </QCSpace>
    </QCCard>

    <QCCard :title="dm.gallery.basic.iconsTitle" :subtitle="dm.gallery.basic.iconsSub">
      <div class="demo-icon-grid">
        <div v-for="name in iconNames" :key="name" class="demo-icon-cell">
          <QCIcon :name="name" :size="20" />
          <span>{{ name }}</span>
        </div>
      </div>
    </QCCard>

    <QCCard :title="dm.gallery.basic.cardTitle" :subtitle="dm.gallery.basic.cardSub">
      <p style="margin: 0">{{ dm.gallery.basic.cardBody }}</p>
      <QCDivider>{{ dm.gallery.basic.section }}</QCDivider>
      <QCSpace>
        <span>{{ dm.gallery.basic.left }}</span>
        <QCDivider direction="vertical" />
        <span>{{ dm.gallery.basic.middle }}</span>
        <QCDivider direction="vertical" dashed />
        <span>{{ dm.gallery.basic.right }}</span>
      </QCSpace>
      <template #footer>
        <QCSpace justify="end" fill>
          <QCButton size="sm" variant="ghost">{{ dm.gallery.basic.cancel }}</QCButton>
          <QCButton size="sm">{{ dm.gallery.basic.apply }}</QCButton>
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
