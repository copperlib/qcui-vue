<script setup lang="ts">
import { ref } from 'vue'
import {
  QCButton,
  QCCard,
  QCConfigProvider,
  QCDivider,
  QCIcon,
  QCInput,
  QCMenu,
  QCSelect,
  QCSpace,
  QCTree,
  useTheme,
  type QCMenuItem,
  type QCSelectOption,
  type QCTreeNodeData,
} from 'qcui-vue'
import 'qcui-vue/style.css'

const { theme, toggleTheme } = useTheme('light')
const locale = ref('en-US')
const collapsed = ref(false)
const activeMenu = ref('overview')
const treeFilter = ref('')

const localeOptions: QCSelectOption[] = [
  { label: 'English', value: 'en-US' },
  { label: '简体中文', value: 'zh-CN' },
  { label: '日本語', value: 'ja-JP' },
]

const menuItems: QCMenuItem[] = [
  { key: 'overview', label: 'Overview', icon: 'home' },
  {
    key: 'infra',
    label: 'Infrastructure',
    icon: 'layers',
    children: [
      { key: 'clusters', label: 'Clusters', icon: 'server' },
      { key: 'security', label: 'Security', icon: 'shield' },
    ],
  },
]

const treeData: QCTreeNodeData[] = [
  {
    key: 'prod',
    label: 'Production',
    icon: 'folder-open',
    children: [
      { key: 'api', label: 'api-gateway', icon: 'server', tag: 'v2.1' },
      { key: 'auth', label: 'auth-service', icon: 'shield', tag: 'v1.9' },
    ],
  },
]
</script>

<template>
  <QCConfigProvider :locale="locale" :theme="theme">
    <div style="display: grid; grid-template-columns: 260px 1fr; gap: 16px; padding: 16px">
      <QCCard padding="sm">
        <QCSpace justify="between" fill>
          <strong v-if="!collapsed">Workspace</strong>
          <QCButton size="sm" variant="ghost" @click="collapsed = !collapsed">
            <QCIcon name="panel-left" />
          </QCButton>
        </QCSpace>
        <QCMenu v-model="activeMenu" :items="menuItems" :collapsed="collapsed" default-expand-all />
        <template v-if="!collapsed">
          <QCDivider>Resources</QCDivider>
          <QCInput v-model="treeFilter" size="sm" placeholder="Filter..." clearable />
          <QCTree :data="treeData" :filter-text="treeFilter" checkable show-line default-expand-all />
        </template>
      </QCCard>

      <QCCard :title="`Active View: ${activeMenu}`">
        <template #extra>
          <QCSpace>
            <QCSelect v-model="locale" size="sm" :options="localeOptions" style="width: 140px" />
            <QCButton size="sm" variant="outline" @click="toggleTheme">
              <QCIcon :name="theme === 'dark' ? 'sun' : 'moon'" :size="14" />
            </QCButton>
          </QCSpace>
        </template>
        Main workspace content here.
      </QCCard>
    </div>
  </QCConfigProvider>
</template>
