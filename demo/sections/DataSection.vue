<script setup lang="ts">
import { computed, ref } from 'vue'
import type { QCTableColumn } from '../../src/main'
import { useDemoI18n } from '../i18n'

const { dm } = useDemoI18n()
const activeTab = ref('table')
const activeCollapse = ref(['1'])
const skeletonLoading = ref(true)
const selectedKeys = ref<Array<string | number>>([1])

const columns = computed<QCTableColumn[]>(() => [
  { key: 'name', title: dm.value.gallery.data.colComponent, sortable: true },
  { key: 'category', title: dm.value.gallery.data.colCategory, sortable: true },
  { key: 'status', title: dm.value.gallery.data.colStatus },
  { key: 'size', title: dm.value.gallery.data.colBundle, align: 'right', sortable: true },
])

const rows = [
  { id: 1, name: 'QCButton', category: 'Basic', status: 'Stable', size: 2.1 },
  { id: 2, name: 'QCSelect', category: 'Form', status: 'Stable', size: 4.8 },
  { id: 3, name: 'QCTable', category: 'Data', status: 'Stable', size: 5.3 },
  { id: 4, name: 'QCModal', category: 'Feedback', status: 'Stable', size: 3.0 },
]
</script>

<template>
  <div class="demo-stack">
    <QCCard :title="dm.gallery.data.badgesTitle">
      <QCSpace direction="vertical" align="start" size="md" fill>
        <QCSpace size="lg" wrap>
          <QCBadge :value="5">
            <QCButton size="sm" variant="outline">{{ dm.gallery.data.inbox }}</QCButton>
          </QCBadge>
          <QCBadge :value="120" :max="99" variant="primary">
            <QCButton size="sm" variant="outline">{{ dm.gallery.data.updates }}</QCButton>
          </QCBadge>
          <QCBadge dot variant="success">
            <QCAvatar name="Alice Chen" />
          </QCBadge>
          <QCAvatar name="Bob Li" shape="square" color="#2563eb" />
        </QCSpace>

        <QCSpace wrap>
          <QCTag>{{ dm.gallery.data.defaultTag }}</QCTag>
          <QCTag variant="primary">{{ dm.gallery.data.primaryTag }}</QCTag>
          <QCTag variant="success" effect="solid">{{ dm.gallery.data.successTag }}</QCTag>
          <QCTag variant="warning" effect="outline" round>{{ dm.gallery.data.warningTag }}</QCTag>
          <QCTag variant="danger" closable>{{ dm.gallery.data.closableTag }}</QCTag>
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

    <QCCard :title="dm.gallery.data.tabsTitle">
      <QCTabs v-model="activeTab" variant="line">
        <QCTabPane name="table" :label="dm.gallery.data.tabTable">
          <QCTable
            v-model:selected-keys="selectedKeys"
            :columns="columns"
            :data="rows"
            selectable
            striped
          >
            <template #cell-status>
              <QCTag size="sm" variant="success">{{ dm.gallery.data.stable }}</QCTag>
            </template>
            <template #cell-size="{ value }"> {{ value }} KB </template>
          </QCTable>
        </QCTabPane>

        <QCTabPane name="collapse" :label="dm.gallery.data.tabCollapse">
          <QCCollapse v-model="activeCollapse">
            <QCCollapseItem name="1" :title="dm.gallery.data.q1">
              {{ dm.gallery.data.a1 }}
            </QCCollapseItem>
            <QCCollapseItem name="2" :title="dm.gallery.data.q2">
              {{ dm.gallery.data.a2 }}
            </QCCollapseItem>
          </QCCollapse>
        </QCTabPane>

        <QCTabPane name="skeleton" :label="dm.gallery.data.tabSkeleton">
          <QCSpace direction="vertical" align="start" size="md" fill>
            <QCSwitch
              v-model="skeletonLoading"
              :active-text="dm.gallery.data.loading"
              :inactive-text="dm.gallery.data.loaded"
            />
            <QCSkeleton :loading="skeletonLoading" avatar :rows="3">
              <QCEmpty
                :title="dm.gallery.data.emptyTitle"
                :description="dm.gallery.data.emptyDesc"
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
