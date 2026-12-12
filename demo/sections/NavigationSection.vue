<script setup lang="ts">
import { ref } from 'vue'
import {
  toast,
  type QCBreadcrumbItemData,
  type QCDropdownItem,
  type QCMenuItem,
  type QCStepItem,
  type QCTreeKey,
  type QCTreeNodeData,
} from '../../src/main'

const page = ref(2)
const pageSize = ref(10)
const activeStep = ref(1)
const activeMenu = ref('overview')
const menuCollapsed = ref(false)
const treeFilter = ref('')
const selectedTreeNode = ref<QCTreeKey>('gateway')
const checkedTreeNodes = ref<QCTreeKey[]>(['gateway'])

const breadcrumbItems: QCBreadcrumbItemData[] = [
  { label: 'Home', href: '#home' },
  { label: 'Workspace', href: '#workspace' },
  { label: 'Components' },
]

const dropdownItems: QCDropdownItem[] = [
  { key: 'edit', label: 'Edit item' },
  { key: 'dup', label: 'Duplicate' },
  { key: 'delete', label: 'Delete', divided: true, danger: true },
]

const steps: QCStepItem[] = [
  { title: 'Install', description: 'npm i qcui-vue' },
  { title: 'Configure', description: 'app.use(qcui)' },
  { title: 'Build', description: 'Ship compact UI' },
]

const menuItems: QCMenuItem[] = [
  { key: 'overview', label: 'Overview', icon: 'home' },
  {
    key: 'services',
    label: 'Services',
    icon: 'layers',
    badge: 8,
    children: [
      { key: 'prod', label: 'Production', icon: 'server' },
      { key: 'staging', label: 'Staging', icon: 'activity' },
    ],
  },
  { key: 'security', label: 'Security', icon: 'shield' },
]

const treeData: QCTreeNodeData[] = [
  {
    key: 'us-east',
    label: 'us-east-1',
    icon: 'folder-open',
    children: [
      { key: 'gateway', label: 'api-gateway', icon: 'server', tag: 'prod' },
      { key: 'auth', label: 'auth-service', icon: 'shield', tag: 'prod' },
    ],
  },
  {
    key: 'eu-central',
    label: 'eu-central-1',
    icon: 'folder',
    children: [{ key: 'billing', label: 'billing-worker', icon: 'activity', tag: 'stage' }],
  },
]

function onDropdownSelect(key: string | number) {
  toast.info(`Selected action: ${key}`)
}
</script>

<template>
  <div class="demo-stack">
    <QCCard title="Sidebar Menu (QCMenu)">
      <template #extra>
        <QCSwitch v-model="menuCollapsed" size="sm" active-text="Collapsed" inactive-text="Expanded" />
      </template>
      <div style="max-width: 260px; border: 1px solid var(--qc-border); border-radius: 8px; padding: 8px">
        <QCMenu v-model="activeMenu" :items="menuItems" :collapsed="menuCollapsed" default-expand-all />
      </div>
    </QCCard>

    <QCCard title="Tree Menu (QCTree)">
      <QCSpace direction="vertical" align="stretch" size="sm" fill>
        <QCInput v-model="treeFilter" size="sm" placeholder="Filter tree nodes..." clearable />
        <QCTree
          v-model="selectedTreeNode"
          v-model:checked-keys="checkedTreeNodes"
          :data="treeData"
          :filter-text="treeFilter"
          checkable
          show-line
          default-expand-all
        />
      </QCSpace>
    </QCCard>

    <QCCard title="Breadcrumb & Dropdown">
      <QCSpace justify="between" wrap fill>
        <QCBreadcrumb :items="breadcrumbItems" />
        <QCDropdown :items="dropdownItems" @select="onDropdownSelect">
          <QCButton variant="outline" size="sm">
            Actions
            <template #suffix>
              <QCIcon name="chevron-down" :size="14" />
            </template>
          </QCButton>
        </QCDropdown>
      </QCSpace>
    </QCCard>

    <QCCard title="Pagination">
      <QCPagination
        v-model="page"
        v-model:page-size="pageSize"
        :total="145"
        show-total
        show-size-changer
        show-quick-jumper
      />
    </QCCard>

    <QCCard title="Steps">
      <QCSpace direction="vertical" align="start" size="md" fill>
        <QCSteps :active="activeStep" :items="steps" clickable @step-click="activeStep = $event" />
        <QCSpace>
          <QCButton size="sm" variant="outline" :disabled="activeStep <= 0" @click="activeStep--">
            Prev
          </QCButton>
          <QCButton size="sm" :disabled="activeStep >= steps.length" @click="activeStep++">
            Next
          </QCButton>
        </QCSpace>
      </QCSpace>
    </QCCard>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
