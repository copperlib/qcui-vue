<script setup lang="ts">
import { ref } from 'vue'
import type { QCTableColumn } from '../../src/main'

const activeTab = ref('table')
const activeCollapse = ref(['1'])
const skeletonLoading = ref(true)
const selectedKeys = ref<Array<string | number>>([1])

const columns: QCTableColumn[] = [
  { key: 'name', title: 'Component', sortable: true },
  { key: 'category', title: 'Category', sortable: true },
  { key: 'status', title: 'Status' },
  { key: 'size', title: 'Bundle', align: 'right', sortable: true },
]

const rows = [
  { id: 1, name: 'QCButton', category: 'Basic', status: 'Stable', size: 2.1 },
  { id: 2, name: 'QCSelect', category: 'Form', status: 'Stable', size: 4.8 },
  { id: 3, name: 'QCTable', category: 'Data', status: 'Stable', size: 5.3 },
  { id: 4, name: 'QCModal', category: 'Feedback', status: 'Stable', size: 3.0 },
]
</script>

<template>
  <div class="demo-stack">
    <QCCard title="Badges, Tags, Avatars & Progress">
      <QCSpace direction="vertical" align="start" size="md" fill>
        <QCSpace size="lg" wrap>
          <QCBadge :value="5">
            <QCButton size="sm" variant="outline">Inbox</QCButton>
          </QCBadge>
          <QCBadge :value="120" :max="99" variant="primary">
            <QCButton size="sm" variant="outline">Updates</QCButton>
          </QCBadge>
          <QCBadge dot variant="success">
            <QCAvatar name="Alice Chen" />
          </QCBadge>
          <QCAvatar name="Bob Li" shape="square" color="#2563eb" />
        </QCSpace>

        <QCSpace wrap>
          <QCTag>Default</QCTag>
          <QCTag variant="primary">Primary</QCTag>
          <QCTag variant="success" effect="solid">Success</QCTag>
          <QCTag variant="warning" effect="outline" round>Warning</QCTag>
          <QCTag variant="danger" closable>Closable</QCTag>
        </QCSpace>

        <div style="width: 100%; display: flex; flex-direction: column; gap: 10px">
          <QCProgress :percentage="68" striped />
          <QCProgress :percentage="100" status="success" />
          <QCSpace>
            <QCProgress type="circle" :percentage="75" :size="76" />
            <QCProgress type="circle" :percentage="42" status="warning" :size="76" />
          </QCSpace>
        </div>
      </QCSpace>
    </QCCard>

    <QCCard title="Tabs, Table, Collapse & Skeleton">
      <QCTabs v-model="activeTab" variant="line">
        <QCTabPane name="table" label="Data Table">
          <QCTable
            v-model:selected-keys="selectedKeys"
            :columns="columns"
            :data="rows"
            selectable
            striped
          >
            <template #cell-status="{ value }">
              <QCTag size="sm" variant="success">{{ value }}</QCTag>
            </template>
            <template #cell-size="{ value }"> {{ value }} KB </template>
          </QCTable>
        </QCTabPane>

        <QCTabPane name="collapse" label="Collapse">
          <QCCollapse v-model="activeCollapse">
            <QCCollapseItem name="1" title="What is QCUI Vue?">
              A lightweight, compact, TypeScript-first Vue 3 component library with built-in dark
              mode and CSS custom property tokens.
            </QCCollapseItem>
            <QCCollapseItem name="2" title="Does it support tree-shaking?">
              Yes. Import individual components directly or install the full plugin via app.use(qcui).
            </QCCollapseItem>
          </QCCollapse>
        </QCTabPane>

        <QCTabPane name="skeleton" label="Skeleton & Empty">
          <QCSpace direction="vertical" align="start" size="md" fill>
            <QCSwitch v-model="skeletonLoading" active-text="Loading" inactive-text="Loaded" />
            <QCSkeleton :loading="skeletonLoading" avatar :rows="3">
              <QCEmpty
                title="All caught up"
                description="No pending tasks remain in your queue."
              />
            </QCSkeleton>
          </QCSpace>
        </QCTabPane>
      </QCTabs>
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
