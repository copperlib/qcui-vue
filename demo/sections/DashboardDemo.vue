<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import {
  toast,
  type QCDropdownItem,
  type QCFormRules,
  type QCMenuItem,
  type QCMenuKey,
  type QCSelectOption,
  type QCStepItem,
  type QCTableColumn,
  type QCTreeKey,
  type QCTreeNodeData,
} from '../../src/main'
import { useDemoI18n } from '../i18n'

interface ServiceRow extends Record<string, unknown> {
  id: number
  service: string
  version: string
  env: 'production' | 'staging' | 'dev'
  status: 'healthy' | 'degraded' | 'deploying'
  cpu: number
  memory: number
  replicas: number
  owner: string
  updatedAt: string
}

const { dm, formatDemo } = useDemoI18n()

const timeframe = ref<'24h' | '7d' | '30d'>('24h')
const sidebarCollapsed = ref(false)
const activeMenuKey = ref<QCMenuKey>('overview')
const treeFilter = ref('')
const selectedTreeKey = ref<QCTreeKey | null>(null)
const checkedTreeKeys = ref<QCTreeKey[]>(['svc-101', 'svc-102'])
const previewSkeleton = ref(false)
const tableLoading = ref(false)
const compactTable = ref(false)
const activeTab = ref('services')
const activeRunbook = ref('rollback')
const pipelineStep = ref(2)
const canaryWeight = ref(25)

const searchQuery = ref('')
const envFilter = ref<string | null>(null)
const currentPage = ref(1)
const pageSize = ref(5)
const selectedKeys = ref<Array<string | number>>([101])

const deployModalOpen = ref(false)
const deploySubmitting = ref(false)
const inspectorOpen = ref(false)
const inspectedService = ref<ServiceRow | null>(null)

const deployFormRef = ref<{
  validate: () => Promise<boolean>
  resetFields: () => void
} | null>(null)

const settingsFormRef = ref<{
  validate: () => Promise<boolean>
  resetFields: () => void
} | null>(null)

const services = ref<ServiceRow[]>([
  {
    id: 101,
    service: 'api-gateway',
    version: 'v2.14.0',
    env: 'production',
    status: 'healthy',
    cpu: 42,
    memory: 64,
    replicas: 6,
    owner: 'Alice Chen',
    updatedAt: '4m',
  },
  {
    id: 102,
    service: 'auth-service',
    version: 'v1.9.3',
    env: 'production',
    status: 'healthy',
    cpu: 28,
    memory: 51,
    replicas: 4,
    owner: 'Marcus Vance',
    updatedAt: '19m',
  },
  {
    id: 103,
    service: 'billing-worker',
    version: 'v3.2.1',
    env: 'staging',
    status: 'degraded',
    cpu: 86,
    memory: 79,
    replicas: 3,
    owner: 'Priya Nair',
    updatedAt: '32m',
  },
  {
    id: 104,
    service: 'search-indexer',
    version: 'v4.0.0-rc2',
    env: 'staging',
    status: 'deploying',
    cpu: 61,
    memory: 72,
    replicas: 5,
    owner: 'Daniel Park',
    updatedAt: '1h',
  },
  {
    id: 105,
    service: 'notifications',
    version: 'v1.4.8',
    env: 'production',
    status: 'healthy',
    cpu: 18,
    memory: 35,
    replicas: 2,
    owner: 'Elena Rostova',
    updatedAt: '2h',
  },
  {
    id: 106,
    service: 'analytics-ingest',
    version: 'v2.7.5',
    env: 'dev',
    status: 'healthy',
    cpu: 53,
    memory: 58,
    replicas: 2,
    owner: 'Liam OConnor',
    updatedAt: '3h',
  },
  {
    id: 107,
    service: 'webhook-dispatcher',
    version: 'v1.11.2',
    env: 'production',
    status: 'healthy',
    cpu: 34,
    memory: 44,
    replicas: 4,
    owner: 'Sofia Kim',
    updatedAt: '5h',
  },
  {
    id: 108,
    service: 'media-transcoder',
    version: 'v0.9.8',
    env: 'dev',
    status: 'degraded',
    cpu: 91,
    memory: 84,
    replicas: 1,
    owner: 'Noah Patel',
    updatedAt: '6h',
  },
])

const envOptions = computed<QCSelectOption[]>(() => [
  { label: dm.value.dash.menu.production, value: 'production' },
  { label: dm.value.dash.menu.staging, value: 'staging' },
  { label: dm.value.dash.menu.development, value: 'dev' },
])

const regionOptions: QCSelectOption[] = [
  { label: 'us-east-1 (N. Virginia)', value: 'us-east-1' },
  { label: 'us-west-2 (Oregon)', value: 'us-west-2' },
  { label: 'eu-central-1 (Frankfurt)', value: 'eu-central-1' },
  { label: 'ap-southeast-1 (Singapore)', value: 'ap-southeast-1' },
]

const exportMenuItems = computed<QCDropdownItem[]>(() => [
  { key: 'csv', label: dm.value.dash.toolbar.exportCsv },
  { key: 'json', label: dm.value.dash.toolbar.exportJson },
  { key: 'purge', label: dm.value.dash.toolbar.purgeCaches, divided: true, danger: true },
])

const rowMenuItems = computed<QCDropdownItem[]>(() => [
  { key: 'inspect', label: dm.value.dash.services.actionInspect },
  { key: 'restart', label: dm.value.dash.services.actionRestart },
  { key: 'rollback', label: dm.value.dash.services.actionRollback, divided: true, danger: true },
])

const pipelineSteps = computed<QCStepItem[]>(() => [
  { title: dm.value.dash.pipeline.step1Title, description: dm.value.dash.pipeline.step1Desc },
  { title: dm.value.dash.pipeline.step2Title, description: dm.value.dash.pipeline.step2Desc },
  { title: dm.value.dash.pipeline.step3Title, description: dm.value.dash.pipeline.step3Desc },
  { title: dm.value.dash.pipeline.step4Title, description: dm.value.dash.pipeline.step4Desc },
])

const columns = computed<QCTableColumn[]>(() => [
  { key: 'service', title: dm.value.dash.services.colService, sortable: true },
  { key: 'env', title: dm.value.dash.services.colEnv, sortable: true },
  { key: 'status', title: dm.value.dash.services.colHealth, sortable: true },
  { key: 'cpu', title: dm.value.dash.services.colCpu, sortable: true },
  { key: 'replicas', title: dm.value.dash.services.colReplicas, align: 'center', sortable: true },
  { key: 'owner', title: dm.value.dash.services.colOwner },
  { key: 'actions', title: dm.value.dash.services.colActions, align: 'right' },
])

const deployModel = reactive({
  service: '',
  version: 'v1.0.0',
  env: 'staging' as 'production' | 'staging' | 'dev',
  replicas: 3,
  runSmokeTests: true,
  notes: '',
})

const deployRules = computed<QCFormRules>(() => ({
  service: [
    { required: true, message: dm.value.dash.deployModal.serviceRequired, trigger: 'blur' },
    { min: 3, message: dm.value.dash.deployModal.serviceMin, trigger: 'change' },
  ],
  version: [{ required: true, message: dm.value.dash.deployModal.versionRequired, trigger: 'blur' }],
}))

const settingsModel = reactive({
  strategy: 'canary',
  safeguards: ['smoke', 'rollback'],
  maxReplicas: 12,
  cpuThreshold: 80,
  regions: ['us-east-1', 'eu-central-1'],
  changelogTemplate: 'Automated release promoted after canary verification.',
  autoScale: true,
  maintenanceMode: false,
})

const settingsRules = computed<QCFormRules>(() => ({
  changelogTemplate: [
    { required: true, message: dm.value.dash.settings.changelogRequired, trigger: 'blur' },
  ],
}))

const notifications = ref([
  { id: 1, title: 'billing-worker CPU 86%', time: '3m' },
  { id: 2, title: 'search-indexer canary 25%', time: '14m' },
  { id: 3, title: 'api-gateway v2.14.0 OK', time: '41m' },
])

const kpiStats = computed(() => {
  const multiplier = timeframe.value === '24h' ? 1 : timeframe.value === '7d' ? 7 : 30
  const healthyCount = services.value.filter((s) => s.status === 'healthy').length
  const totalCount = services.value.length
  return {
    activeServices: totalCount,
    healthyCount,
    degradedCount: services.value.filter((s) => s.status === 'degraded').length,
    sla: timeframe.value === '24h' ? 99.94 : timeframe.value === '7d' ? 99.89 : 99.82,
    deploySuccess: Math.round((healthyCount / Math.max(1, totalCount)) * 100),
    deploysCount: 18 * multiplier,
    spend: (1420 * (timeframe.value === '24h' ? 1 : timeframe.value === '7d' ? 6.4 : 26.5)).toFixed(0),
  }
})

const filteredServices = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return services.value.filter((item) => {
    const matchesSearch =
      !q ||
      item.service.toLowerCase().includes(q) ||
      item.owner.toLowerCase().includes(q) ||
      item.version.toLowerCase().includes(q)
    const matchesEnv = !envFilter.value || item.env === envFilter.value
    return matchesSearch && matchesEnv
  })
})

const pagedServices = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredServices.value.slice(start, start + pageSize.value)
})

function envLabel(env: ServiceRow['env']): string {
  return dm.value.dash.envs[env]
}

function statusLabel(status: ServiceRow['status']): string {
  return dm.value.dash.statuses[status]
}

function statusTagVariant(status: ServiceRow['status']) {
  if (status === 'healthy') return 'success'
  if (status === 'degraded') return 'danger'
  return 'warning'
}

function envTagVariant(env: ServiceRow['env']) {
  if (env === 'production') return 'primary'
  if (env === 'staging') return 'info'
  return 'default'
}

function cpuProgressStatus(cpu: number) {
  if (cpu >= 85) return 'danger'
  if (cpu >= 70) return 'warning'
  return 'default'
}

function refreshMetrics() {
  tableLoading.value = true
  setTimeout(() => {
    tableLoading.value = false
    toast.success(formatDemo(dm.value.dash.toasts.refreshed, { tf: timeframe.value }))
  }, 450)
}

function handleExportSelect(key: string | number) {
  if (key === 'purge') {
    toast.warning(dm.value.dash.toasts.purged)
  } else {
    toast.info(formatDemo(dm.value.dash.toasts.exported, { fmt: String(key).toUpperCase() }))
  }
}

function openInspector(row: Record<string, unknown>) {
  inspectedService.value = row as ServiceRow
  inspectorOpen.value = true
}

function handleRowAction(key: string | number, row: Record<string, unknown>) {
  const item = row as ServiceRow
  if (key === 'inspect') {
    openInspector(item)
  } else if (key === 'restart') {
    item.status = 'deploying'
    toast.info(formatDemo(dm.value.dash.toasts.restartedOne, { name: item.service }))
  } else if (key === 'rollback') {
    item.status = 'healthy'
    item.cpu = Math.max(15, item.cpu - 20)
    toast.warning(formatDemo(dm.value.dash.toasts.rolledBack, { name: item.service }))
  }
}

function restartSelected() {
  const count = selectedKeys.value.length
  if (count === 0) return
  services.value.forEach((s) => {
    if (selectedKeys.value.includes(s.id)) {
      s.status = 'healthy'
    }
  })
  toast.success(formatDemo(dm.value.dash.toasts.restartedMany, { count }))
  selectedKeys.value = []
}

function resetFilters() {
  searchQuery.value = ''
  envFilter.value = null
  currentPage.value = 1
}

async function submitDeployment() {
  if (!deployFormRef.value) return
  const valid = await deployFormRef.value.validate()
  if (!valid) return
  deploySubmitting.value = true
  setTimeout(() => {
    const nextId = Math.max(100, ...services.value.map((s) => s.id)) + 1
    services.value.unshift({
      id: nextId,
      service: deployModel.service.trim(),
      version: deployModel.version.trim(),
      env: deployModel.env,
      status: deployModel.runSmokeTests ? 'deploying' : 'healthy',
      cpu: 22,
      memory: 40,
      replicas: deployModel.replicas,
      owner: 'You',
      updatedAt: '0m',
    })
    deploySubmitting.value = false
    deployModalOpen.value = false
    currentPage.value = 1
    toast.success(
      formatDemo(dm.value.dash.toasts.deployed, {
        name: deployModel.service,
        ver: deployModel.version,
      }),
    )
    deployFormRef.value?.resetFields()
  }, 300)
}

async function saveSettings() {
  if (!settingsFormRef.value) return
  const valid = await settingsFormRef.value.validate()
  if (!valid) {
    toast.danger(dm.value.dash.toasts.settingsError)
    return
  }
  toast.success(
    formatDemo(dm.value.dash.toasts.settingsSaved, {
      strategy: settingsModel.strategy,
      count: settingsModel.regions.length,
    }),
  )
}

function updateInspectedReplicas(val: number | null) {
  if (!inspectedService.value || val === null) return
  inspectedService.value.replicas = val
}

const sidebarMenuItems = computed<QCMenuItem[]>(() => [
  { key: 'overview', label: dm.value.dash.menu.overview, icon: 'home' },
  {
    key: 'deployments',
    label: dm.value.dash.menu.deployments,
    icon: 'layers',
    badge: services.value.length,
    children: [
      { key: 'all-services', label: dm.value.dash.menu.allServices, icon: 'server' },
      {
        key: 'env-production',
        label: dm.value.dash.menu.production,
        icon: 'shield',
        badge: services.value.filter((s) => s.env === 'production').length,
      },
      {
        key: 'env-staging',
        label: dm.value.dash.menu.staging,
        icon: 'activity',
        badge: services.value.filter((s) => s.env === 'staging').length,
      },
      {
        key: 'env-dev',
        label: dm.value.dash.menu.development,
        icon: 'folder',
        badge: services.value.filter((s) => s.env === 'dev').length,
      },
    ],
  },
  {
    key: 'operations',
    label: dm.value.dash.menu.operations,
    icon: 'settings',
    children: [
      { key: 'tab-settings', label: dm.value.dash.menu.releasePolicy, icon: 'settings' },
      { key: 'tab-runbooks', label: dm.value.dash.menu.runbooksQuotas, icon: 'file' },
    ],
  },
])

const clusterTreeData = computed<QCTreeNodeData[]>(() => {
  const envs: Array<{ key: 'production' | 'staging' | 'dev'; label: string }> = [
    { key: 'production', label: dm.value.dash.tree.prodCluster },
    { key: 'staging', label: dm.value.dash.tree.stageCluster },
    { key: 'dev', label: dm.value.dash.tree.devCluster },
  ]
  return envs.map((group) => ({
    key: `tree-env-${group.key}`,
    label: group.label,
    icon: 'folder-open',
    children: services.value
      .filter((s) => s.env === group.key)
      .map((s) => ({
        key: `svc-${s.id}`,
        label: s.service,
        icon: 'server',
        tag: s.version,
      })),
  }))
})

const currentBreadcrumbLabel = computed(() => {
  const b = dm.value.dash.breadcrumb
  if (activeMenuKey.value === 'env-production') return b.prodServices
  if (activeMenuKey.value === 'env-staging') return b.stageServices
  if (activeMenuKey.value === 'env-dev') return b.devServices
  if (activeMenuKey.value === 'tab-settings') return b.releaseSettings
  if (activeMenuKey.value === 'tab-runbooks') return b.runbooksQuotas
  return b.releaseDashboard
})

function handleMenuSelect(key: QCMenuKey) {
  if (key === 'overview' || key === 'all-services') {
    activeTab.value = 'services'
    envFilter.value = null
    currentPage.value = 1
  } else if (key === 'env-production') {
    activeTab.value = 'services'
    envFilter.value = 'production'
    currentPage.value = 1
  } else if (key === 'env-staging') {
    activeTab.value = 'services'
    envFilter.value = 'staging'
    currentPage.value = 1
  } else if (key === 'env-dev') {
    activeTab.value = 'services'
    envFilter.value = 'dev'
    currentPage.value = 1
  } else if (key === 'tab-settings') {
    activeTab.value = 'settings'
  } else if (key === 'tab-runbooks') {
    activeTab.value = 'runbooks'
  }
}

function handleTreeSelect(key: QCTreeKey) {
  const str = String(key)
  if (str.startsWith('tree-env-')) {
    const env = str.replace('tree-env-', '')
    activeTab.value = 'services'
    envFilter.value = env
    currentPage.value = 1
    return
  }
  if (str.startsWith('svc-')) {
    const id = Number(str.replace('svc-', ''))
    const match = services.value.find((s) => s.id === id)
    if (match) {
      openInspector(match)
    }
  }
}
</script>

<template>
  <div class="dash-shell" :class="{ 'is-collapsed': sidebarCollapsed }">
    <!-- Left Sidebar: Navigation Menu & Cluster Tree -->
    <aside class="dash-sidebar" :class="{ 'is-collapsed': sidebarCollapsed }">
      <div class="dash-sidebar__head">
        <span v-if="!sidebarCollapsed" class="dash-sidebar__title">{{ dm.dash.sidebarTitle }}</span>
        <QCTooltip
          :content="sidebarCollapsed ? dm.dash.expandSidebar : dm.dash.collapseSidebar"
          placement="right"
        >
          <QCButton
            size="sm"
            variant="ghost"
            :aria-label="sidebarCollapsed ? dm.dash.expandSidebar : dm.dash.collapseSidebar"
            @click="sidebarCollapsed = !sidebarCollapsed"
          >
            <QCIcon name="panel-left" :size="15" />
          </QCButton>
        </QCTooltip>
      </div>

      <QCMenu
        v-model="activeMenuKey"
        :items="sidebarMenuItems"
        :collapsed="sidebarCollapsed"
        default-expand-all
        @select="handleMenuSelect"
      />

      <template v-if="!sidebarCollapsed">
        <QCDivider align="left">{{ dm.dash.clusterTree }}</QCDivider>

        <div class="dash-tree-box">
          <QCInput
            v-model="treeFilter"
            size="sm"
            :placeholder="dm.dash.filterClusterTree"
            clearable
          >
            <template #prefix>
              <QCIcon name="search" :size="13" />
            </template>
          </QCInput>

          <QCTree
            v-model="selectedTreeKey"
            v-model:checked-keys="checkedTreeKeys"
            :data="clusterTreeData"
            :filter-text="treeFilter"
            checkable
            show-line
            default-expand-all
            @select="handleTreeSelect"
          />
        </div>
      </template>
    </aside>

    <div class="dash">
      <!-- Top Context & Toolbar -->
      <div class="dash-topbar">
        <QCBreadcrumb separator="/">
          <QCBreadcrumbItem href="#workspace">{{ dm.dash.breadcrumb.workspace }}</QCBreadcrumbItem>
          <QCBreadcrumbItem href="#production">{{ dm.dash.breadcrumb.production }}</QCBreadcrumbItem>
          <QCBreadcrumbItem>{{ currentBreadcrumbLabel }}</QCBreadcrumbItem>
        </QCBreadcrumb>

        <QCSpace wrap>
          <QCButtonGroup size="sm">
            <QCButton
              :variant="timeframe === '24h' ? 'primary' : 'outline'"
              @click="timeframe = '24h'"
            >
              24h
            </QCButton>
            <QCButton
              :variant="timeframe === '7d' ? 'primary' : 'outline'"
              @click="timeframe = '7d'"
            >
              7d
            </QCButton>
            <QCButton
              :variant="timeframe === '30d' ? 'primary' : 'outline'"
              @click="timeframe = '30d'"
            >
              30d
            </QCButton>
          </QCButtonGroup>

          <QCPopover :title="dm.dash.toolbar.recentEvents" placement="bottom" width="280px">
            <QCBadge :value="notifications.length" variant="danger">
              <QCButton size="sm" variant="outline" :aria-label="dm.dash.toolbar.alerts">
                <template #prefix>
                  <QCIcon name="info" :size="14" />
                </template>
                {{ dm.dash.toolbar.alerts }}
              </QCButton>
            </QCBadge>
            <template #content>
              <div class="dash-notif-list">
                <div v-for="n in notifications" :key="n.id" class="dash-notif-item">
                  <span>{{ n.title }}</span>
                  <small>{{ n.time }}</small>
                </div>
              </div>
            </template>
          </QCPopover>

          <QCDropdown :items="exportMenuItems" placement="bottom-end" @select="handleExportSelect">
            <QCButton size="sm" variant="outline">
              {{ dm.dash.toolbar.export }}
              <template #suffix>
                <QCIcon name="chevron-down" :size="14" />
              </template>
            </QCButton>
          </QCDropdown>

          <QCTooltip :content="dm.dash.toolbar.refreshTooltip" placement="bottom">
            <QCButton size="sm" variant="secondary" @click="refreshMetrics">
              <template #prefix>
                <QCIcon name="clock" :size="14" />
              </template>
              {{ dm.dash.toolbar.refresh }}
            </QCButton>
          </QCTooltip>

          <QCButton size="sm" @click="deployModalOpen = true">
            <template #prefix>
              <QCIcon name="plus" :size="14" />
            </template>
            {{ dm.dash.toolbar.newDeployment }}
          </QCButton>
        </QCSpace>
      </div>

      <!-- Status Alerts -->
      <QCAlert
        v-if="settingsModel.maintenanceMode"
        type="warning"
        :title="dm.dash.alerts.maintenanceTitle"
        :description="dm.dash.alerts.maintenanceDesc"
      />
      <QCAlert
        type="info"
        :title="dm.dash.alerts.canaryTitle"
        :description="dm.dash.alerts.canaryDesc"
        closable
      />

      <!-- KPI Overview Row -->
      <div class="dash-kpi-head">
        <span class="dash-section-title">{{ dm.dash.kpi.overviewTitle }} ({{ timeframe }})</span>
        <QCSwitch
          v-model="previewSkeleton"
          size="sm"
          :active-text="dm.dash.kpi.skeletonOn"
          :inactive-text="dm.dash.kpi.skeletonOff"
        />
      </div>

      <div class="dash-kpi-grid">
        <QCCard shadow="hover" padding="md">
          <QCSkeleton :loading="previewSkeleton" :rows="2" :title="true">
            <div class="dash-kpi-label">{{ dm.dash.kpi.activeServices }}</div>
            <div class="dash-kpi-value">{{ kpiStats.activeServices }}</div>
            <div class="dash-kpi-meta">
              <QCTag size="sm" variant="success">
                {{ kpiStats.healthyCount }} {{ dm.dash.kpi.healthy }}
              </QCTag>
              <QCDivider direction="vertical" />
              <QCTag size="sm" variant="danger">
                {{ kpiStats.degradedCount }} {{ dm.dash.kpi.degraded }}
              </QCTag>
            </div>
          </QCSkeleton>
        </QCCard>

        <QCCard shadow="hover" padding="md">
          <QCSkeleton :loading="previewSkeleton" :rows="2" :title="true">
            <div class="dash-kpi-row">
              <div>
                <div class="dash-kpi-label">{{ dm.dash.kpi.clusterSla }}</div>
                <div class="dash-kpi-value">{{ kpiStats.sla }}%</div>
                <div class="dash-kpi-sub">{{ dm.dash.kpi.targetSla }}</div>
              </div>
              <QCProgress type="circle" :percentage="kpiStats.sla" status="success" :size="62" />
            </div>
          </QCSkeleton>
        </QCCard>

        <QCCard shadow="hover" padding="md">
          <QCSkeleton :loading="previewSkeleton" :rows="2" :title="true">
            <div class="dash-kpi-label">{{ dm.dash.kpi.healthRolloutRate }}</div>
            <div class="dash-kpi-value">{{ kpiStats.deploySuccess }}%</div>
            <QCProgress :percentage="kpiStats.deploySuccess" striped style="margin-top: 8px" />
          </QCSkeleton>
        </QCCard>

        <QCCard shadow="hover" padding="md">
          <QCSkeleton :loading="previewSkeleton" :rows="2" :title="true">
            <div class="dash-kpi-label">{{ dm.dash.kpi.estimatedCompute }}</div>
            <div class="dash-kpi-value">${{ kpiStats.spend }}</div>
            <div class="dash-kpi-sub">
              {{ kpiStats.deploysCount }} {{ dm.dash.kpi.deploymentsIn }} {{ timeframe }}
            </div>
          </QCSkeleton>
        </QCCard>
      </div>

      <!-- Active Release Pipeline -->
      <QCCard :title="dm.dash.pipeline.title" subtitle="search-indexer v4.0.0-rc2">
        <template #extra>
          <QCTag variant="warning" effect="light" round>
            {{ dm.dash.pipeline.canaryBadge }} {{ canaryWeight }}%
          </QCTag>
        </template>

        <QCSpace direction="vertical" align="stretch" size="md" fill>
          <QCSteps
            :active="pipelineStep"
            :items="pipelineSteps"
            clickable
            @step-click="pipelineStep = $event"
          />

          <div class="dash-canary-bar">
            <span class="dash-canary-label">
              {{ dm.dash.pipeline.trafficSplit }} <strong>{{ canaryWeight }}%</strong>
            </span>
            <div class="dash-canary-slider">
              <QCSlider
                v-model="canaryWeight"
                :step="5"
                :marks="{ 0: '0%', 25: '25%', 50: '50%', 100: '100%' }"
              />
            </div>
          </div>
        </QCSpace>

        <template #footer>
          <QCSpace justify="between" wrap fill>
            <span class="dash-muted">{{ dm.dash.pipeline.hint }}</span>
            <QCSpace>
              <QCButton
                size="sm"
                variant="outline"
                :disabled="pipelineStep <= 0"
                @click="pipelineStep--"
              >
                {{ dm.dash.pipeline.prevStage }}
              </QCButton>
              <QCButton
                size="sm"
                :disabled="pipelineStep >= pipelineSteps.length"
                @click="
                  () => {
                    pipelineStep++
                    toast.success(dm.dash.toasts.promoted)
                  }
                "
              >
                {{ dm.dash.pipeline.promoteStage }}
              </QCButton>
            </QCSpace>
          </QCSpace>
        </template>
      </QCCard>

      <!-- Main Workspace Tabs -->
      <QCCard padding="md">
        <QCTabs v-model="activeTab" variant="line">
          <!-- Tab 1: Services & Deployments -->
          <QCTabPane name="services" :label="dm.dash.tabs.services">
            <div class="dash-toolbar">
              <QCSpace wrap>
                <QCInput
                  v-model="searchQuery"
                  size="sm"
                  :placeholder="dm.dash.services.searchPlaceholder"
                  clearable
                  style="width: 240px"
                >
                  <template #prefix>
                    <QCIcon name="search" :size="14" />
                  </template>
                </QCInput>

                <QCSelect
                  v-model="envFilter"
                  size="sm"
                  :options="envOptions"
                  :placeholder="dm.dash.services.allEnvs"
                  clearable
                  style="width: 170px"
                />

                <QCSwitch
                  v-model="compactTable"
                  size="sm"
                  :active-text="dm.dash.services.compact"
                  :inactive-text="dm.dash.services.normal"
                />
              </QCSpace>

              <QCSpace v-if="selectedKeys.length > 0">
                <QCTag variant="primary">
                  {{ selectedKeys.length }} {{ dm.dash.services.selectedCount }}
                </QCTag>
                <QCButton size="sm" variant="outline" @click="restartSelected">
                  {{ dm.dash.services.restartSelected }}
                </QCButton>
              </QCSpace>
            </div>

            <div v-if="searchQuery || envFilter" class="dash-active-filters">
              <QCTag v-if="searchQuery" size="sm" closable @close="searchQuery = ''">
                {{ dm.dash.services.queryPrefix }}: {{ searchQuery }}
              </QCTag>
              <QCTag v-if="envFilter" size="sm" variant="info" closable @close="envFilter = null">
                {{ dm.dash.services.envPrefix }}: {{ envLabel(envFilter as ServiceRow['env']) }}
              </QCTag>
            </div>

            <QCSpinner :loading="tableLoading" :label="dm.dash.services.syncing">
              <QCTable
                v-model:selected-keys="selectedKeys"
                :columns="columns"
                :data="pagedServices"
                :compact="compactTable"
                selectable
                striped
                @row-click="openInspector"
              >
                <template #cell-service="{ row }">
                  <div class="dash-service-cell">
                    <strong>{{ row.service }}</strong>
                    <span class="dash-muted">{{ row.version }} · {{ row.updatedAt }}</span>
                  </div>
                </template>

                <template #cell-env="{ value }">
                  <QCTag size="sm" :variant="envTagVariant(value as ServiceRow['env'])">
                    {{ envLabel(value as ServiceRow['env']) }}
                  </QCTag>
                </template>

                <template #cell-status="{ value }">
                  <QCTag
                    size="sm"
                    effect="outline"
                    round
                    :variant="statusTagVariant(value as ServiceRow['status'])"
                  >
                    {{ statusLabel(value as ServiceRow['status']) }}
                  </QCTag>
                </template>

                <template #cell-cpu="{ value }">
                  <div style="min-width: 120px">
                    <QCProgress
                      :percentage="Number(value)"
                      size="sm"
                      :status="cpuProgressStatus(Number(value))"
                    />
                  </div>
                </template>

                <template #cell-owner="{ value }">
                  <QCSpace size="xs">
                    <QCAvatar :name="String(value)" size="sm" />
                    <span>{{ value }}</span>
                  </QCSpace>
                </template>

                <template #cell-actions="{ row }">
                  <div @click.stop>
                    <QCDropdown
                      :items="rowMenuItems"
                      placement="bottom-end"
                      @select="handleRowAction($event, row)"
                    >
                      <QCButton size="sm" variant="ghost" :aria-label="dm.dash.services.colActions">
                        <QCIcon name="more-horizontal" :size="15" />
                      </QCButton>
                    </QCDropdown>
                  </div>
                </template>

                <template #empty>
                  <QCEmpty
                    :title="dm.dash.services.emptyTitle"
                    :description="dm.dash.services.emptyDesc"
                  >
                    <QCButton size="sm" variant="outline" @click="resetFilters">
                      {{ dm.dash.services.resetFilters }}
                    </QCButton>
                  </QCEmpty>
                </template>
              </QCTable>
            </QCSpinner>

            <div class="dash-pagination">
              <QCPagination
                v-model="currentPage"
                v-model:page-size="pageSize"
                :total="filteredServices.length"
                :page-sizes="[5, 8, 12]"
                show-total
                show-size-changer
                show-quick-jumper
              />
            </div>
          </QCTabPane>

          <!-- Tab 2: Release Settings -->
          <QCTabPane name="settings" :label="dm.dash.tabs.settings">
            <QCForm
              ref="settingsFormRef"
              :model="settingsModel"
              :rules="settingsRules"
              label-position="top"
            >
              <div class="dash-settings-grid">
                <QCFormItem :label="dm.dash.settings.rolloutStrategy">
                  <QCRadioGroup v-model="settingsModel.strategy" variant="button">
                    <QCRadio value="canary" :label="dm.dash.settings.canary" />
                    <QCRadio value="blue-green" :label="dm.dash.settings.blueGreen" />
                    <QCRadio value="rolling" :label="dm.dash.settings.rolling" />
                  </QCRadioGroup>
                </QCFormItem>

                <QCFormItem :label="dm.dash.settings.maxReplicas">
                  <QCInputNumber v-model="settingsModel.maxReplicas" :min="1" :max="64" />
                </QCFormItem>

                <QCFormItem :label="dm.dash.settings.targetRegions">
                  <QCSelect
                    v-model="settingsModel.regions"
                    :options="regionOptions"
                    multiple
                    searchable
                    clearable
                  />
                </QCFormItem>

                <QCFormItem :label="`${dm.dash.settings.cpuThreshold} (${settingsModel.cpuThreshold}%)`">
                  <QCSlider
                    v-model="settingsModel.cpuThreshold"
                    :min="50"
                    :max="95"
                    show-stops
                    :step="5"
                  />
                </QCFormItem>
              </div>

              <QCFormItem :label="dm.dash.settings.safeguards">
                <QCCheckboxGroup v-model="settingsModel.safeguards">
                  <QCCheckbox value="smoke" :label="dm.dash.settings.reqSmoke" />
                  <QCCheckbox value="rollback" :label="dm.dash.settings.autoRollback" />
                  <QCCheckbox value="approval" :label="dm.dash.settings.peerApproval" />
                </QCCheckboxGroup>
              </QCFormItem>

              <QCFormItem :label="dm.dash.settings.changelogLabel" prop="changelogTemplate">
                <QCTextarea
                  v-model="settingsModel.changelogTemplate"
                  :maxlength="200"
                  show-count
                  clearable
                  autosize
                />
              </QCFormItem>

              <QCSpace wrap size="lg">
                <QCSwitch
                  v-model="settingsModel.autoScale"
                  :active-text="dm.dash.settings.autoScaleOn"
                  :inactive-text="dm.dash.settings.autoScaleOff"
                />
                <QCSwitch
                  v-model="settingsModel.maintenanceMode"
                  :active-text="dm.dash.settings.maintenanceOn"
                  :inactive-text="dm.dash.settings.maintenanceOff"
                />
              </QCSpace>

              <QCSpace style="margin-top: 8px">
                <QCButton type="submit" @click="saveSettings">{{ dm.dash.settings.savePolicy }}</QCButton>
                <QCButton variant="outline" @click="settingsFormRef?.resetFields()">
                  {{ dm.dash.settings.reset }}
                </QCButton>
              </QCSpace>
            </QCForm>
          </QCTabPane>

          <!-- Tab 3: Runbooks & Diagnostics -->
          <QCTabPane name="runbooks" :label="dm.dash.tabs.runbooks">
            <QCDivider align="left">{{ dm.dash.runbooks.heading }}</QCDivider>

            <QCCollapse v-model="activeRunbook" accordion>
              <QCCollapseItem name="rollback" :title="dm.dash.runbooks.r1Title">
                {{ dm.dash.runbooks.r1Body }}
              </QCCollapseItem>
              <QCCollapseItem name="latency" :title="dm.dash.runbooks.r2Title">
                {{ dm.dash.runbooks.r2Body }}
              </QCCollapseItem>
              <QCCollapseItem name="failover" :title="dm.dash.runbooks.r3Title">
                {{ dm.dash.runbooks.r3Body }}
              </QCCollapseItem>
            </QCCollapse>

            <QCDivider align="left">{{ dm.dash.runbooks.quotasHeading }}</QCDivider>

            <QCSpace direction="vertical" align="stretch" size="sm" fill>
              <div>
                <div class="dash-quota-head">
                  <span>{{ dm.dash.runbooks.vcpu }}</span>
                  <span class="dash-muted">{{ dm.dash.runbooks.vcpuUnit }}</span>
                </div>
                <QCProgress :percentage="64" />
              </div>
              <div>
                <div class="dash-quota-head">
                  <span>{{ dm.dash.runbooks.memory }}</span>
                  <span class="dash-muted">{{ dm.dash.runbooks.memoryUnit }}</span>
                </div>
                <QCProgress :percentage="78" status="warning" />
              </div>
              <div>
                <div class="dash-quota-head">
                  <span>{{ dm.dash.runbooks.storage }}</span>
                  <span class="dash-muted">{{ dm.dash.runbooks.storageUnit }}</span>
                </div>
                <QCProgress :percentage="41" status="success" />
              </div>
            </QCSpace>
          </QCTabPane>
        </QCTabs>
      </QCCard>

      <!-- New Deployment Modal -->
      <QCModal
        v-model="deployModalOpen"
        :title="dm.dash.deployModal.title"
        :confirm-text="dm.dash.deployModal.confirm"
        :confirm-loading="deploySubmitting"
        @confirm="submitDeployment"
      >
        <QCForm ref="deployFormRef" :model="deployModel" :rules="deployRules" label-position="top">
          <QCFormItem :label="dm.dash.deployModal.serviceLabel" prop="service">
            <QCInput
              v-model="deployModel.service"
              :placeholder="dm.dash.deployModal.servicePlaceholder"
              clearable
            />
          </QCFormItem>

          <div class="dash-settings-grid">
            <QCFormItem :label="dm.dash.deployModal.versionLabel" prop="version">
              <QCInput v-model="deployModel.version" placeholder="v1.0.0" />
            </QCFormItem>

            <QCFormItem :label="dm.dash.deployModal.envLabel" prop="env">
              <QCSelect v-model="deployModel.env" :options="envOptions" />
            </QCFormItem>
          </div>

          <QCFormItem :label="dm.dash.deployModal.replicasLabel">
            <QCInputNumber v-model="deployModel.replicas" :min="1" :max="20" />
          </QCFormItem>

          <QCFormItem :label="dm.dash.deployModal.notesLabel">
            <QCTextarea
              v-model="deployModel.notes"
              :placeholder="dm.dash.deployModal.notesPlaceholder"
              :maxlength="160"
              show-count
            />
          </QCFormItem>

          <QCCheckbox v-model="deployModel.runSmokeTests" :label="dm.dash.deployModal.smokeCheck" />
        </QCForm>
      </QCModal>

      <!-- Service Inspector Drawer -->
      <QCDrawer v-model="inspectorOpen" :title="dm.dash.inspector.title" placement="right" size="400px">
        <template v-if="inspectedService">
          <QCSpace align="center" size="md">
            <QCAvatar :name="inspectedService.owner" size="lg" />
            <div>
              <div style="font-size: 16px; font-weight: 600; color: var(--qc-text)">
                {{ inspectedService.service }}
              </div>
              <QCSpace size="xs" style="margin-top: 4px">
                <QCTag size="sm" :variant="envTagVariant(inspectedService.env)">
                  {{ envLabel(inspectedService.env) }}
                </QCTag>
                <QCTag size="sm" :variant="statusTagVariant(inspectedService.status)">
                  {{ statusLabel(inspectedService.status) }}
                </QCTag>
              </QCSpace>
            </div>
          </QCSpace>

          <QCDivider>{{ dm.dash.inspector.runtimeMetrics }}</QCDivider>

          <QCSpace direction="vertical" align="stretch" size="md" fill>
            <div>
              <div class="dash-quota-head">
                <span>{{ dm.dash.inspector.cpuUtil }}</span>
                <span>{{ inspectedService.cpu }}%</span>
              </div>
              <QCProgress
                :percentage="inspectedService.cpu"
                :status="cpuProgressStatus(inspectedService.cpu)"
              />
            </div>

            <div>
              <div class="dash-quota-head">
                <span>{{ dm.dash.inspector.memUtil }}</span>
                <span>{{ inspectedService.memory }}%</span>
              </div>
              <QCProgress :percentage="inspectedService.memory" />
            </div>

            <QCFormItem :label="dm.dash.inspector.scaleReplicas">
              <QCInputNumber
                :model-value="inspectedService.replicas"
                :min="1"
                :max="24"
                @update:model-value="updateInspectedReplicas"
              />
            </QCFormItem>
          </QCSpace>
        </template>

        <template #footer>
          <QCSpace justify="end" fill>
            <QCButton variant="outline" @click="inspectorOpen = false">
              {{ dm.dash.inspector.close }}
            </QCButton>
            <QCButton
              v-if="inspectedService"
              @click="
                () => {
                  if (inspectedService) {
                    inspectedService.status = 'healthy'
                    toast.success(
                      formatDemo(dm.dash.toasts.restartedOne, { name: inspectedService.service }),
                    )
                  }
                }
              "
            >
              {{ dm.dash.inspector.restart }}
            </QCButton>
          </QCSpace>
        </template>
      </QCDrawer>
    </div>
  </div>
</template>

<style scoped>
.dash-shell {
  display: grid;
  grid-template-columns: 270px 1fr;
  gap: 18px;
  align-items: start;
}

.dash-shell.is-collapsed {
  grid-template-columns: 68px 1fr;
}

.dash-sidebar {
  position: sticky;
  top: 72px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background-color: var(--qc-bg);
  border: 1px solid var(--qc-border);
  border-radius: var(--qc-radius-lg);
}

.dash-sidebar.is-collapsed {
  align-items: center;
  padding: 10px 8px;
}

.dash-sidebar__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-bottom: 4px;
}

.dash-sidebar.is-collapsed .dash-sidebar__head {
  justify-content: center;
}

.dash-sidebar__title {
  font-size: var(--qc-text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--qc-text-muted);
}

.dash-tree-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 360px;
  overflow-y: auto;
}

.dash {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

@media (max-width: 960px) {
  .dash-shell,
  .dash-shell.is-collapsed {
    grid-template-columns: 1fr;
  }
  .dash-sidebar {
    position: static;
  }
}

.dash-topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.dash-kpi-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.dash-section-title {
  font-size: var(--qc-text-sm);
  font-weight: 600;
  color: var(--qc-text-secondary);
}

.dash-kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
}

.dash-kpi-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.dash-kpi-label {
  font-size: var(--qc-text-xs);
  color: var(--qc-text-muted);
  font-weight: 500;
}

.dash-kpi-value {
  margin-top: 4px;
  font-size: 24px;
  font-weight: 700;
  color: var(--qc-text);
  font-variant-numeric: tabular-nums;
}

.dash-kpi-sub {
  margin-top: 4px;
  font-size: var(--qc-text-xs);
  color: var(--qc-text-muted);
}

.dash-kpi-meta {
  margin-top: 10px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.dash-canary-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  padding-top: 4px;
}

.dash-canary-label {
  font-size: var(--qc-text-xs);
  color: var(--qc-text-secondary);
  min-width: 150px;
}

.dash-canary-slider {
  flex: 1;
  min-width: 220px;
}

.dash-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
}

.dash-active-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}

.dash-service-cell {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dash-muted {
  font-size: var(--qc-text-xs);
  color: var(--qc-text-muted);
}

.dash-pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 14px;
}

.dash-settings-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
}

.dash-quota-head {
  display: flex;
  justify-content: space-between;
  font-size: var(--qc-text-xs);
  margin-bottom: 4px;
}

.dash-notif-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dash-notif-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--qc-border);
  font-size: var(--qc-text-xs);
}

.dash-notif-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.dash-notif-item small {
  color: var(--qc-text-muted);
}
</style>
