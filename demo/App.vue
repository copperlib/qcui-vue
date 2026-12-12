<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { locales, setLocale, useTheme, type QCSelectOption } from '../src/main'
import { useDemoI18n } from './i18n'
import BasicSection from './sections/BasicSection.vue'
import DashboardDemo from './sections/DashboardDemo.vue'
import DataSection from './sections/DataSection.vue'
import FeedbackSection from './sections/FeedbackSection.vue'
import FormSection from './sections/FormSection.vue'
import NavigationSection from './sections/NavigationSection.vue'

const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null
const initialTheme = params?.get('theme') === 'dark' ? 'dark' : 'light'
const initialView = params?.get('view') === 'gallery' ? 'gallery' : 'dashboard'
const sectionParam = params?.get('section')
const validSections = ['all', 'basic', 'form', 'data', 'navigation', 'feedback'] as const
type SectionKey = (typeof validSections)[number]
const initialSection: SectionKey = validSections.includes(sectionParam as SectionKey)
  ? (sectionParam as SectionKey)
  : 'all'

const localeParam = params?.get('locale')
const initialLocale = localeParam && localeParam in locales ? localeParam : 'en-US'

const { theme, toggleTheme } = useTheme(initialTheme)
const currentLocale = ref<string>(initialLocale)
watch(
  currentLocale,
  (loc) => {
    setLocale(loc)
  },
  { immediate: true },
)
const { dm } = useDemoI18n()
const viewMode = ref<'dashboard' | 'gallery'>(initialView)
const activeSection = ref<SectionKey>(initialSection)
const search = ref('')

const localeOptions: QCSelectOption[] = [
  { label: 'English (en-US)', value: 'en-US' },
  { label: '简体中文 (zh-CN)', value: 'zh-CN' },
  { label: '繁體中文 (zh-TW)', value: 'zh-TW' },
  { label: '日本語 (ja-JP)', value: 'ja-JP' },
  { label: '한국어 (ko-KR)', value: 'ko-KR' },
  { label: 'Español (es-ES)', value: 'es-ES' },
  { label: 'Français (fr-FR)', value: 'fr-FR' },
  { label: 'Deutsch (de-DE)', value: 'de-DE' },
]

const navItems = computed(() => [
  { key: 'all' as const, label: dm.value.app.nav.all },
  { key: 'basic' as const, label: dm.value.app.nav.basic },
  { key: 'form' as const, label: dm.value.app.nav.form },
  { key: 'data' as const, label: dm.value.app.nav.data },
  { key: 'navigation' as const, label: dm.value.app.nav.navigation },
  { key: 'feedback' as const, label: dm.value.app.nav.feedback },
])

const visibleSections = computed(() => {
  const q = search.value.trim().toLowerCase()
  const matches = (keywords: string) => !q || keywords.includes(q)
  return {
    basic:
      (activeSection.value === 'all' || activeSection.value === 'basic') &&
      matches('button buttongroup icon card divider space basic layout'),
    form:
      (activeSection.value === 'all' || activeSection.value === 'form') &&
      matches('input textarea inputnumber checkbox radio switch select slider form validation'),
    data:
      (activeSection.value === 'all' || activeSection.value === 'data') &&
      matches('badge tag avatar progress skeleton empty table tabs collapse data'),
    navigation:
      (activeSection.value === 'all' || activeSection.value === 'navigation') &&
      matches('breadcrumb pagination dropdown steps navigation'),
    feedback:
      (activeSection.value === 'all' || activeSection.value === 'feedback') &&
      matches('alert spinner modal drawer tooltip popover toast feedback'),
  }
})
</script>

<template>
  <QCConfigProvider :locale="currentLocale" class="demo-shell">
    <header class="demo-header">
      <div class="demo-brand">
        <strong>QCUI Vue</strong>
        <QCTag size="sm" variant="primary">{{ dm.app.badge }}</QCTag>
      </div>

      <QCSpace wrap>
        <QCButtonGroup size="sm">
          <QCButton
            :variant="viewMode === 'dashboard' ? 'primary' : 'outline'"
            @click="viewMode = 'dashboard'"
          >
            {{ dm.app.dashboard }}
          </QCButton>
          <QCButton
            :variant="viewMode === 'gallery' ? 'primary' : 'outline'"
            @click="viewMode = 'gallery'"
          >
            {{ dm.app.gallery }}
          </QCButton>
        </QCButtonGroup>

        <QCInput
          v-if="viewMode === 'gallery'"
          v-model="search"
          size="sm"
          :placeholder="dm.app.filterSections"
          clearable
          style="width: 200px"
        >
          <template #prefix>
            <QCIcon name="search" :size="14" />
          </template>
        </QCInput>

        <QCSelect
          v-model="currentLocale"
          size="sm"
          :options="localeOptions"
          style="width: 175px"
        />

        <QCButton size="sm" variant="outline" @click="toggleTheme">
          <template #prefix>
            <QCIcon :name="theme === 'dark' ? 'sun' : 'moon'" :size="14" />
          </template>
          {{ theme === 'dark' ? dm.app.light : dm.app.dark }}
        </QCButton>
      </QCSpace>
    </header>

    <main v-if="viewMode === 'dashboard'" class="demo-dashboard-wrap">
      <DashboardDemo />
    </main>

    <div v-else class="demo-body">
      <aside class="demo-sidebar">
        <button
          v-for="item in navItems"
          :key="item.key"
          type="button"
          class="demo-nav-btn"
          :class="{ 'is-active': activeSection === item.key }"
          @click="activeSection = item.key"
        >
          {{ item.label }}
        </button>
      </aside>

      <main class="demo-main">
        <BasicSection v-if="visibleSections.basic" />
        <FormSection v-if="visibleSections.form" />
        <DataSection v-if="visibleSections.data" />
        <NavigationSection v-if="visibleSections.navigation" />
        <FeedbackSection v-if="visibleSections.feedback" />
      </main>
    </div>

    <QCToastContainer />
  </QCConfigProvider>
</template>

<style>
body {
  margin: 0;
  background-color: var(--qc-bg-subtle);
  color: var(--qc-text);
  font-family: var(--qc-font-sans);
}

.demo-shell {
  min-height: 100vh;
}

.demo-header {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 24px;
  background-color: var(--qc-bg);
  border-bottom: 1px solid var(--qc-border);
}

.demo-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
}

.demo-dashboard-wrap {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px 24px 40px;
}

.demo-body {
  max-width: 1180px;
  margin: 0 auto;
  padding: 20px 24px;
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 20px;
}

.demo-sidebar {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.demo-nav-btn {
  padding: 8px 12px;
  border: none;
  border-radius: var(--qc-radius-md);
  background: transparent;
  color: var(--qc-text-secondary);
  text-align: left;
  font-size: var(--qc-text-sm);
  font-weight: 500;
  cursor: pointer;
}

.demo-nav-btn:hover {
  background-color: var(--qc-bg-muted);
  color: var(--qc-text);
}

.demo-nav-btn.is-active {
  background-color: var(--qc-primary-soft);
  color: var(--qc-primary);
}

.demo-main {
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}

@media (max-width: 768px) {
  .demo-body {
    grid-template-columns: 1fr;
  }
  .demo-sidebar {
    flex-direction: row;
    flex-wrap: wrap;
  }
}
</style>
