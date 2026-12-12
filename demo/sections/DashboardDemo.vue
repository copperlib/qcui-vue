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
    updatedAt: '4m ago',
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
    updatedAt: '19m ago',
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
    updatedAt: '32m ago',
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
    updatedAt: '1h ago',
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
    updatedAt: '2h ago',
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
    updatedAt: '3h ago',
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
    updatedAt: '5h ago',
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
    updatedAt: '6h ago',
  },
])

const envOptions: QCSelectOption[] = [
  { label: 'Production', value: 'production' },
  { label: 'Staging', value: 'staging' },
  { label: 'Development', value: 'dev' },
]

const regionOptions: QCSelectOption[] = [
  { label: 'us-east-1 (N. Virginia)', value: 'us-east-1' },
  { label: 'us-west-2 (Oregon)', value: 'us-west-2' },
  { label: 'eu-central-1 (Frankfurt)', value: 'eu-central-1' },
  { label: 'ap-southeast-1 (Singapore)', value: 'ap-southeast-1' },
]

const exportMenuItems: QCDropdownItem[] = [
  { key: 'csv', label: 'Export CSV Report' },
  { key: 'json', label: 'Download JSON Snapshot' },
  { key: 'purge', label: 'Purge Stale Caches', divided: true, danger: true },
]

const rowMenuItems: QCDropdownItem[] = [
  { key: 'inspect', label: 'Inspect Service' },
  { key: 'restart', label: 'Rolling Restart' },
  { key: 'rollback', label: 'Rollback Version', divided: true, danger: true },
]

const pipelineSteps: QCStepItem[] = [
  { title: 'Build & Test', description: '34/34 checks passed' },
  { title: 'Security Scan', description: '0 critical CVEs' },
  { title: 'Canary Rollout', description: 'Monitoring error budget' },
  { title: 'Production Live', description: 'Full traffic promotion' },
]

const columns: QCTableColumn[] = [
  { key: 'service', title: 'Service', sortable: true },
  { key: 'env', title: 'Environment', sortable: true },
  { key: 'status', title: 'Health', sortable: true },
  { key: 'cpu', title: 'CPU Load', sortable: true },
  { key: 'replicas', title: 'Replicas', align: 'center', sortable: true },
  { key: 'owner', title: 'Owner' },
  { key: 'actions', title: 'Actions', align: 'right' },
]

const deployModel = reactive({
  service: '',
  version: 'v1.0.0',
  env: 'staging' as 'production' | 'staging' | 'dev',
  replicas: 3,
  runSmokeTests: true,
  notes: '',
})

const deployRules: QCFormRules = {
  service: [
    { required: true, message: 'Service name is required', trigger: 'blur' },
    { min: 3, message: 'Must be at least 3 characters', trigger: 'change' },
  ],
  version: [{ required: true, message: 'Version tag is required', trigger: 'blur' }],
}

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

const settingsRules: QCFormRules = {
  changelogTemplate: [{ required: true, message: 'Changelog template is required', trigger: 'blur' }],
}

const notifications = ref([
  { id: 1, title: 'billing-worker high CPU (86%)', time: '3m ago' },
  { id: 2, title: 'search-indexer canary at 25%', time: '14m ago' },
  { id: 3, title: 'api-gateway v2.14.0 healthy', time: '41m ago' },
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
    toast.success(`Metrics refreshed for ${timeframe.value} window`)
  }, 450)
}

function handleExportSelect(key: string | number) {
  if (key === 'purge') {
    toast.warning('Stale edge caches queued for purge')
  } else {
    toast.info(`Generated ${String(key).toUpperCase()} export`)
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
    toast.info(`Rolling restart triggered for ${item.service}`)
  } else if (key === 'rollback') {
    item.status = 'healthy'
    item.cpu = Math.max(15, item.cpu - 20)
    toast.warning(`Rolled back ${item.service} to previous stable build`)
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
  toast.success(`Restarted ${count} selected service(s)`)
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
      updatedAt: 'just now',
    })
    deploySubmitting.value = false
    deployModalOpen.value = false
    currentPage.value = 1
    toast.success(`Deployment started for ${deployModel.service} (${deployModel.version})`)
    deployFormRef.value?.resetFields()
  }, 300)
}

async function saveSettings() {
  if (!settingsFormRef.value) return
  const valid = await settingsFormRef.value.validate()
  if (!valid) {
    toast.danger('Please fix settings validation errors before saving')
    return
  }
  toast.success(`Saved ${settingsModel.strategy} rollout policy across ${settingsModel.regions.length} region(s)`)
}

function updateInspectedReplicas(val: number | null) {
  if (!inspectedService.value || val === null) return
  inspectedService.value.replicas = val
}

const sidebarMenuItems = computed<QCMenuItem[]>(() => [
  { key: 'overview', label: 'Overview', icon: 'home' },
  {
    key: 'deployments',
    label: 'Deployments',
    icon: 'layers',
    badge: services.value.length,
    children: [
      { key: 'all-services', label: 'All Services', icon: 'server' },
      {
        key: 'env-production',
        label: 'Production',
        icon: 'shield',
        badge: services.value.filter((s) => s.env === 'production').length,
      },
      {
        key: 'env-staging',
        label: 'Staging',
        icon: 'activity',
        badge: services.value.filter((s) => s.env === 'staging').length,
      },
      {
        key: 'env-dev',
        label: 'Development',
        icon: 'folder',
        badge: services.value.filter((s) => s.env === 'dev').length,
      },
    ],
  },
  {
    key: 'operations',
    label: 'Operations',
    icon: 'settings',
    children: [
      { key: 'tab-settings', label: 'Release Policy', icon: 'settings' },
      { key: 'tab-runbooks', label: 'Runbooks & Quotas', icon: 'file' },
    ],
  },
])

const clusterTreeData = computed<QCTreeNodeData[]>(() => {
  const envs: Array<{ key: 'production' | 'staging' | 'dev'; label: string }> = [
    { key: 'production', label: 'Production Cluster' },
    { key: 'staging', label: 'Staging Cluster' },
    { key: 'dev', label: 'Development Cluster' },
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
  if (activeMenuKey.value === 'env-production') return 'Production Services'
  if (activeMenuKey.value === 'env-staging') return 'Staging Services'
  if (activeMenuKey.value === 'env-dev') return 'Development Services'
  if (activeMenuKey.value === 'tab-settings') return 'Release Settings'
  if (activeMenuKey.value === 'tab-runbooks') return 'Runbooks & Quotas'
  return 'Release Dashboard'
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
        <span v-if="!sidebarCollapsed" class="dash-sidebar__title">Navigation</span>
        <QCTooltip :content="sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'" placement="right">
          <QCButton
            size="sm"
            variant="ghost"
            aria-label="Toggle sidebar"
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
        <QCDivider align="left">Cluster Tree</QCDivider>

        <div class="dash-tree-box">
          <QCInput
            v-model="treeFilter"
            size="sm"
            placeholder="Filter cluster tree..."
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
        <QCBreadcrumbItem href="#workspace">Workspace</QCBreadcrumbItem>
        <QCBreadcrumbItem href="#production">Production</QCBreadcrumbItem>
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

        <QCPopover title="Recent Events" placement="bottom" width="280px">
          <QCBadge :value="notifications.length" variant="danger">
            <QCButton size="sm" variant="outline" aria-label="Notifications">
              <template #prefix>
                <QCIcon name="info" :size="14" />
              </template>
              Alerts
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
            Export
            <template #suffix>
              <QCIcon name="chevron-down" :size="14" />
            </template>
          </QCButton>
        </QCDropdown>

        <QCTooltip content="Refresh telemetry metrics" placement="bottom">
          <QCButton size="sm" variant="secondary" @click="refreshMetrics">
            <template #prefix>
              <QCIcon name="clock" :size="14" />
            </template>
            Refresh
          </QCButton>
        </QCTooltip>

        <QCButton size="sm" @click="deployModalOpen = true">
          <template #prefix>
            <QCIcon name="plus" :size="14" />
          </template>
          New Deployment
        </QCButton>
      </QCSpace>
    </div>

    <!-- Status Alerts -->
    <QCAlert
      v-if="settingsModel.maintenanceMode"
      type="warning"
      title="Maintenance Mode Enabled"
      description="Automated production promotions are paused until maintenance mode is disabled in Release Settings."
    />
    <QCAlert
      type="info"
      title="Canary Rollout Active"
      description="search-indexer v4.0.0-rc2 is receiving canary traffic. Monitor latency before promoting to 100%."
      closable
    />

    <!-- KPI Overview Row -->
    <div class="dash-kpi-head">
      <span class="dash-section-title">Cluster Overview ({{ timeframe }})</span>
      <QCSwitch
        v-model="previewSkeleton"
        size="sm"
        active-text="Skeleton On"
        inactive-text="Skeleton Off"
      />
    </div>

    <div class="dash-kpi-grid">
      <QCCard shadow="hover" padding="md">
        <QCSkeleton :loading="previewSkeleton" :rows="2" :title="true">
          <div class="dash-kpi-label">Active Services</div>
          <div class="dash-kpi-value">{{ kpiStats.activeServices }}</div>
          <div class="dash-kpi-meta">
            <QCTag size="sm" variant="success">{{ kpiStats.healthyCount }} healthy</QCTag>
            <QCDivider direction="vertical" />
            <QCTag size="sm" variant="danger">{{ kpiStats.degradedCount }} degraded</QCTag>
          </div>
        </QCSkeleton>
      </QCCard>

      <QCCard shadow="hover" padding="md">
        <QCSkeleton :loading="previewSkeleton" :rows="2" :title="true">
          <div class="dash-kpi-row">
            <div>
              <div class="dash-kpi-label">Cluster SLA</div>
              <div class="dash-kpi-value">{{ kpiStats.sla }}%</div>
              <div class="dash-kpi-sub">Target 99.90%</div>
            </div>
            <QCProgress type="circle" :percentage="kpiStats.sla" status="success" :size="62" />
          </div>
        </QCSkeleton>
      </QCCard>

      <QCCard shadow="hover" padding="md">
        <QCSkeleton :loading="previewSkeleton" :rows="2" :title="true">
          <div class="dash-kpi-label">Health &amp; Rollout Rate</div>
          <div class="dash-kpi-value">{{ kpiStats.deploySuccess }}%</div>
          <QCProgress :percentage="kpiStats.deploySuccess" striped style="margin-top: 8px" />
        </QCSkeleton>
      </QCCard>

      <QCCard shadow="hover" padding="md">
        <QCSkeleton :loading="previewSkeleton" :rows="2" :title="true">
          <div class="dash-kpi-label">Estimated Compute</div>
          <div class="dash-kpi-value">${{ kpiStats.spend }}</div>
          <div class="dash-kpi-sub">{{ kpiStats.deploysCount }} deployments in {{ timeframe }}</div>
        </QCSkeleton>
      </QCCard>
    </div>

    <!-- Active Release Pipeline -->
    <QCCard title="Active Release Pipeline" subtitle="search-indexer v4.0.0-rc2">
      <template #extra>
        <QCTag variant="warning" effect="light" round>Canary {{ canaryWeight }}%</QCTag>
      </template>

      <QCSpace direction="vertical" align="stretch" size="md" fill>
        <QCSteps
          :active="pipelineStep"
          :items="pipelineSteps"
          clickable
          @step-click="pipelineStep = $event"
        />

        <div class="dash-canary-bar">
          <span class="dash-canary-label">Canary Traffic Split: <strong>{{ canaryWeight }}%</strong></span>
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
          <span class="dash-muted">Click any step or use controls to simulate rollout progress</span>
          <QCSpace>
            <QCButton
              size="sm"
              variant="outline"
              :disabled="pipelineStep <= 0"
              @click="pipelineStep--"
            >
              Previous Stage
            </QCButton>
            <QCButton
              size="sm"
              :disabled="pipelineStep >= pipelineSteps.length"
              @click="
                () => {
                  pipelineStep++
                  toast.success('Promoted release to next stage')
                }
              "
            >
              Promote Stage
            </QCButton>
          </QCSpace>
        </QCSpace>
      </template>
    </QCCard>

    <!-- Main Workspace Tabs -->
    <QCCard padding="md">
      <QCTabs v-model="activeTab" variant="line">
        <!-- Tab 1: Services & Deployments -->
        <QCTabPane name="services" label="Services & Deployments">
          <div class="dash-toolbar">
            <QCSpace wrap>
              <QCInput
                v-model="searchQuery"
                size="sm"
                placeholder="Search service, owner, version..."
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
                placeholder="All environments"
                clearable
                style="width: 170px"
              />

              <QCSwitch v-model="compactTable" size="sm" active-text="Compact" inactive-text="Normal" />
            </QCSpace>

            <QCSpace v-if="selectedKeys.length > 0">
              <QCTag variant="primary">{{ selectedKeys.length }} selected</QCTag>
              <QCButton size="sm" variant="outline" @click="restartSelected">
                Restart Selected
              </QCButton>
            </QCSpace>
          </div>

          <div v-if="searchQuery || envFilter" class="dash-active-filters">
            <QCTag v-if="searchQuery" size="sm" closable @close="searchQuery = ''">
              Query: {{ searchQuery }}
            </QCTag>
            <QCTag v-if="envFilter" size="sm" variant="info" closable @close="envFilter = null">
              Env: {{ envFilter }}
            </QCTag>
          </div>

          <QCSpinner :loading="tableLoading" label="Syncing cluster state...">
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
                  {{ value }}
                </QCTag>
              </template>

              <template #cell-status="{ value }">
                <QCTag
                  size="sm"
                  effect="outline"
                  round
                  :variant="statusTagVariant(value as ServiceRow['status'])"
                >
                  {{ value }}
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
                    <QCButton size="sm" variant="ghost" aria-label="Row actions">
                      <QCIcon name="more-horizontal" :size="15" />
                    </QCButton>
                  </QCDropdown>
                </div>
              </template>

              <template #empty>
                <QCEmpty
                  title="No matching services"
                  description="Try clearing your search query or switching the environment filter."
                >
                  <QCButton size="sm" variant="outline" @click="resetFilters">
                    Reset Filters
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
        <QCTabPane name="settings" label="Release Settings">
          <QCForm
            ref="settingsFormRef"
            :model="settingsModel"
            :rules="settingsRules"
            label-position="top"
          >
            <div class="dash-settings-grid">
              <QCFormItem label="Rollout Strategy">
                <QCRadioGroup v-model="settingsModel.strategy" variant="button">
                  <QCRadio value="canary" label="Canary" />
                  <QCRadio value="blue-green" label="Blue / Green" />
                  <QCRadio value="rolling" label="Rolling" />
                </QCRadioGroup>
              </QCFormItem>

              <QCFormItem label="Max Replicas Per Service">
                <QCInputNumber v-model="settingsModel.maxReplicas" :min="1" :max="64" />
              </QCFormItem>

              <QCFormItem label="Target Regions">
                <QCSelect
                  v-model="settingsModel.regions"
                  :options="regionOptions"
                  multiple
                  searchable
                  clearable
                />
              </QCFormItem>

              <QCFormItem :label="`CPU Alert Threshold (${settingsModel.cpuThreshold}%)`">
                <QCSlider v-model="settingsModel.cpuThreshold" :min="50" :max="95" show-stops :step="5" />
              </QCFormItem>
            </div>

            <QCFormItem label="Deployment Safeguards">
              <QCCheckboxGroup v-model="settingsModel.safeguards">
                <QCCheckbox value="smoke" label="Require smoke tests" />
                <QCCheckbox value="rollback" label="Auto-rollback on 5xx spike" />
                <QCCheckbox value="approval" label="Require peer approval" />
              </QCCheckboxGroup>
            </QCFormItem>

            <QCFormItem label="Default Changelog Template" prop="changelogTemplate">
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
                active-text="Auto-Scale Enabled"
                inactive-text="Auto-Scale Paused"
              />
              <QCSwitch
                v-model="settingsModel.maintenanceMode"
                active-text="Maintenance Mode On"
                inactive-text="Maintenance Mode Off"
              />
            </QCSpace>

            <QCSpace style="margin-top: 8px">
              <QCButton type="submit" @click="saveSettings">Save Policy</QCButton>
              <QCButton variant="outline" @click="settingsFormRef?.resetFields()">Reset</QCButton>
            </QCSpace>
          </QCForm>
        </QCTabPane>

        <!-- Tab 3: Runbooks & Diagnostics -->
        <QCTabPane name="runbooks" label="Runbooks & Quotas">
          <QCDivider align="left">Incident Runbooks</QCDivider>

          <QCCollapse v-model="activeRunbook" accordion>
            <QCCollapseItem name="rollback" title="1. Immediate Canary Rollback Procedure">
              Shift canary weight back to 0% using the pipeline slider, then trigger Rolling
              Restart or Rollback Version from the service action menu.
            </QCCollapseItem>
            <QCCollapseItem name="latency" title="2. High CPU / Memory Saturation Triage">
              Click any degraded service row to open the Inspector drawer, increase replica count,
              and verify downstream database connection pools.
            </QCCollapseItem>
            <QCCollapseItem name="failover" title="3. Multi-Region Failover Checklist">
              Confirm Target Regions in Release Settings include at least two availability zones
              before draining primary ingress nodes.
            </QCCollapseItem>
          </QCCollapse>

          <QCDivider align="left">Cluster Capacity Quotas</QCDivider>

          <QCSpace direction="vertical" align="stretch" size="sm" fill>
            <div>
              <div class="dash-quota-head">
                <span>Compute vCPU Usage</span>
                <span class="dash-muted">64 / 100 cores</span>
              </div>
              <QCProgress :percentage="64" />
            </div>
            <div>
              <div class="dash-quota-head">
                <span>Memory Allocation</span>
                <span class="dash-muted">78 / 100 GiB</span>
              </div>
              <QCProgress :percentage="78" status="warning" />
            </div>
            <div>
              <div class="dash-quota-head">
                <span>Artifact Storage</span>
                <span class="dash-muted">41 / 100 TB</span>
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
      title="New Service Deployment"
      confirm-text="Deploy Service"
      :confirm-loading="deploySubmitting"
      @confirm="submitDeployment"
    >
      <QCForm ref="deployFormRef" :model="deployModel" :rules="deployRules" label-position="top">
        <QCFormItem label="Service Name" prop="service">
          <QCInput v-model="deployModel.service" placeholder="e.g. recommendation-api" clearable />
        </QCFormItem>

        <div class="dash-settings-grid">
          <QCFormItem label="Version Tag" prop="version">
            <QCInput v-model="deployModel.version" placeholder="v1.0.0" />
          </QCFormItem>

          <QCFormItem label="Environment" prop="env">
            <QCSelect v-model="deployModel.env" :options="envOptions" />
          </QCFormItem>
        </div>

        <QCFormItem label="Initial Replicas">
          <QCInputNumber v-model="deployModel.replicas" :min="1" :max="20" />
        </QCFormItem>

        <QCFormItem label="Release Notes">
          <QCTextarea
            v-model="deployModel.notes"
            placeholder="Summary of changes..."
            :maxlength="160"
            show-count
          />
        </QCFormItem>

        <QCCheckbox v-model="deployModel.runSmokeTests" label="Run automated smoke tests on startup" />
      </QCForm>
    </QCModal>

    <!-- Service Inspector Drawer -->
    <QCDrawer v-model="inspectorOpen" title="Service Inspector" placement="right" size="400px">
      <template v-if="inspectedService">
        <QCSpace align="center" size="md">
          <QCAvatar :name="inspectedService.owner" size="lg" />
          <div>
            <div style="font-size: 16px; font-weight: 600; color: var(--qc-text)">
              {{ inspectedService.service }}
            </div>
            <QCSpace size="xs" style="margin-top: 4px">
              <QCTag size="sm" :variant="envTagVariant(inspectedService.env)">
                {{ inspectedService.env }}
              </QCTag>
              <QCTag size="sm" :variant="statusTagVariant(inspectedService.status)">
                {{ inspectedService.status }}
              </QCTag>
            </QCSpace>
          </div>
        </QCSpace>

        <QCDivider>Runtime Metrics</QCDivider>

        <QCSpace direction="vertical" align="stretch" size="md" fill>
          <div>
            <div class="dash-quota-head">
              <span>CPU Utilization</span>
              <span>{{ inspectedService.cpu }}%</span>
            </div>
            <QCProgress
              :percentage="inspectedService.cpu"
              :status="cpuProgressStatus(inspectedService.cpu)"
            />
          </div>

          <div>
            <div class="dash-quota-head">
              <span>Memory Utilization</span>
              <span>{{ inspectedService.memory }}%</span>
            </div>
            <QCProgress :percentage="inspectedService.memory" />
          </div>

          <QCFormItem label="Scale Replicas">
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
          <QCButton variant="outline" @click="inspectorOpen = false">Close</QCButton>
          <QCButton
            v-if="inspectedService"
            @click="
              () => {
                if (inspectedService) {
                  inspectedService.status = 'healthy'
                  toast.success(`Restarted ${inspectedService.service}`)
                }
              }
            "
          >
            Trigger Restart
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
