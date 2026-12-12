import { computed } from 'vue'
import { useLocale } from '../src/main'

export interface DemoMessages {
  app: {
    badge: string
    dashboard: string
    gallery: string
    filterSections: string
    light: string
    dark: string
    nav: {
      all: string
      basic: string
      form: string
      data: string
      navigation: string
      feedback: string
    }
  }
  dash: {
    sidebarTitle: string
    expandSidebar: string
    collapseSidebar: string
    clusterTree: string
    filterClusterTree: string
    menu: {
      overview: string
      deployments: string
      allServices: string
      production: string
      staging: string
      development: string
      operations: string
      releasePolicy: string
      runbooksQuotas: string
    }
    tree: {
      prodCluster: string
      stageCluster: string
      devCluster: string
    }
    breadcrumb: {
      workspace: string
      production: string
      releaseDashboard: string
      prodServices: string
      stageServices: string
      devServices: string
      releaseSettings: string
      runbooksQuotas: string
    }
    toolbar: {
      alerts: string
      recentEvents: string
      export: string
      exportCsv: string
      exportJson: string
      purgeCaches: string
      refresh: string
      refreshTooltip: string
      newDeployment: string
    }
    alerts: {
      maintenanceTitle: string
      maintenanceDesc: string
      canaryTitle: string
      canaryDesc: string
    }
    kpi: {
      overviewTitle: string
      skeletonOn: string
      skeletonOff: string
      activeServices: string
      healthy: string
      degraded: string
      deploying: string
      clusterSla: string
      targetSla: string
      healthRolloutRate: string
      estimatedCompute: string
      deploymentsIn: string
    }
    pipeline: {
      title: string
      canaryBadge: string
      step1Title: string
      step1Desc: string
      step2Title: string
      step2Desc: string
      step3Title: string
      step3Desc: string
      step4Title: string
      step4Desc: string
      trafficSplit: string
      hint: string
      prevStage: string
      promoteStage: string
    }
    tabs: {
      services: string
      settings: string
      runbooks: string
    }
    services: {
      searchPlaceholder: string
      allEnvs: string
      compact: string
      normal: string
      selectedCount: string
      restartSelected: string
      queryPrefix: string
      envPrefix: string
      syncing: string
      emptyTitle: string
      emptyDesc: string
      resetFilters: string
      colService: string
      colEnv: string
      colHealth: string
      colCpu: string
      colReplicas: string
      colOwner: string
      colActions: string
      actionInspect: string
      actionRestart: string
      actionRollback: string
    }
    envs: {
      production: string
      staging: string
      dev: string
    }
    statuses: {
      healthy: string
      degraded: string
      deploying: string
    }
    settings: {
      rolloutStrategy: string
      canary: string
      blueGreen: string
      rolling: string
      maxReplicas: string
      targetRegions: string
      cpuThreshold: string
      safeguards: string
      reqSmoke: string
      autoRollback: string
      peerApproval: string
      changelogLabel: string
      changelogRequired: string
      autoScaleOn: string
      autoScaleOff: string
      maintenanceOn: string
      maintenanceOff: string
      savePolicy: string
      reset: string
    }
    runbooks: {
      heading: string
      r1Title: string
      r1Body: string
      r2Title: string
      r2Body: string
      r3Title: string
      r3Body: string
      quotasHeading: string
      vcpu: string
      vcpuUnit: string
      memory: string
      memoryUnit: string
      storage: string
      storageUnit: string
    }
    deployModal: {
      title: string
      confirm: string
      serviceLabel: string
      servicePlaceholder: string
      serviceRequired: string
      serviceMin: string
      versionLabel: string
      versionRequired: string
      envLabel: string
      replicasLabel: string
      notesLabel: string
      notesPlaceholder: string
      smokeCheck: string
    }
    inspector: {
      title: string
      runtimeMetrics: string
      cpuUtil: string
      memUtil: string
      scaleReplicas: string
      close: string
      restart: string
    }
    toasts: {
      refreshed: string
      purged: string
      exported: string
      restartedOne: string
      rolledBack: string
      restartedMany: string
      deployed: string
      settingsError: string
      settingsSaved: string
      promoted: string
    }
  }
  gallery: {
    basic: {
      buttonsTitle: string
      buttonsSub: string
      primary: string
      secondary: string
      outline: string
      ghost: string
      danger: string
      link: string
      small: string
      medium: string
      large: string
      rounded: string
      saving: string
      clickToLoad: string
      disabled: string
      day: string
      week: string
      month: string
      iconsTitle: string
      iconsSub: string
      cardTitle: string
      cardSub: string
      cardBody: string
      section: string
      left: string
      middle: string
      right: string
      cancel: string
      apply: string
    }
    form: {
      title: string
      subtitle: string
      username: string
      usernameHelp: string
      usernamePlaceholder: string
      usernameRequired: string
      usernameMin: string
      password: string
      passwordPlaceholder: string
      passwordRequired: string
      passwordMin: string
      role: string
      seats: string
      bio: string
      bioPlaceholder: string
      skills: string
      plan: string
      free: string
      pro: string
      team: string
      emailAlerts: string
      on: string
      off: string
      threshold: string
      submit: string
      reset: string
      submitted: string
      fixErrors: string
    }
    data: {
      badgesTitle: string
      inbox: string
      updates: string
      defaultTag: string
      primaryTag: string
      successTag: string
      warningTag: string
      closableTag: string
      tabsTitle: string
      tabTable: string
      tabCollapse: string
      tabSkeleton: string
      colComponent: string
      colCategory: string
      colStatus: string
      colBundle: string
      stable: string
      q1: string
      a1: string
      q2: string
      a2: string
      loading: string
      loaded: string
      emptyTitle: string
      emptyDesc: string
    }
    nav: {
      menuTitle: string
      collapsed: string
      expanded: string
      treeTitle: string
      treeFilter: string
      breadcrumbTitle: string
      actions: string
      paginationTitle: string
      stepsTitle: string
      prev: string
      next: string
      selectedAction: string
    }
    feedback: {
      alertsTitle: string
      infoTitle: string
      infoDesc: string
      successTitle: string
      successDesc: string
      warningTitle: string
      warningDesc: string
      errorTitle: string
      errorDesc: string
      overlaysTitle: string
      openModal: string
      openDrawer: string
      triggerToast: string
      toastMsg: string
      toastTitle: string
      hoverTooltip: string
      tooltipHint: string
      clickPopover: string
      popoverTitle: string
      popoverContent: string
      spinnerTitle: string
      spinnerLabel: string
      wrappedContent: string
      stopLoading: string
      startLoading: string
      modalTitle: string
      modalBody: string
      modalConfirmed: string
      drawerTitle: string
      drawerBody: string
      close: string
    }
  }
}

const enUSDemo: DemoMessages = {
  app: {
    badge: '44 Components',
    dashboard: 'Dashboard',
    gallery: 'Component Gallery',
    filterSections: 'Filter sections...',
    light: 'Light',
    dark: 'Dark',
    nav: {
      all: 'All Components',
      basic: 'Basic & Layout',
      form: 'Form & Inputs',
      data: 'Data Display',
      navigation: 'Navigation',
      feedback: 'Feedback & Overlays',
    },
  },
  dash: {
    sidebarTitle: 'Navigation',
    expandSidebar: 'Expand sidebar',
    collapseSidebar: 'Collapse sidebar',
    clusterTree: 'Cluster Tree',
    filterClusterTree: 'Filter cluster tree...',
    menu: {
      overview: 'Overview',
      deployments: 'Deployments',
      allServices: 'All Services',
      production: 'Production',
      staging: 'Staging',
      development: 'Development',
      operations: 'Operations',
      releasePolicy: 'Release Policy',
      runbooksQuotas: 'Runbooks & Quotas',
    },
    tree: {
      prodCluster: 'Production Cluster',
      stageCluster: 'Staging Cluster',
      devCluster: 'Development Cluster',
    },
    breadcrumb: {
      workspace: 'Workspace',
      production: 'Production',
      releaseDashboard: 'Release Dashboard',
      prodServices: 'Production Services',
      stageServices: 'Staging Services',
      devServices: 'Development Services',
      releaseSettings: 'Release Settings',
      runbooksQuotas: 'Runbooks & Quotas',
    },
    toolbar: {
      alerts: 'Alerts',
      recentEvents: 'Recent Events',
      export: 'Export',
      exportCsv: 'Export CSV Report',
      exportJson: 'Download JSON Snapshot',
      purgeCaches: 'Purge Stale Caches',
      refresh: 'Refresh',
      refreshTooltip: 'Refresh telemetry metrics',
      newDeployment: 'New Deployment',
    },
    alerts: {
      maintenanceTitle: 'Maintenance Mode Enabled',
      maintenanceDesc:
        'Automated production promotions are paused until maintenance mode is disabled in Release Settings.',
      canaryTitle: 'Canary Rollout Active',
      canaryDesc:
        'search-indexer v4.0.0-rc2 is receiving canary traffic. Monitor latency before promoting to 100%.',
    },
    kpi: {
      overviewTitle: 'Cluster Overview',
      skeletonOn: 'Skeleton On',
      skeletonOff: 'Skeleton Off',
      activeServices: 'Active Services',
      healthy: 'healthy',
      degraded: 'degraded',
      deploying: 'deploying',
      clusterSla: 'Cluster SLA',
      targetSla: 'Target 99.90%',
      healthRolloutRate: 'Health & Rollout Rate',
      estimatedCompute: 'Estimated Compute',
      deploymentsIn: 'deployments in',
    },
    pipeline: {
      title: 'Active Release Pipeline',
      canaryBadge: 'Canary',
      step1Title: 'Build & Test',
      step1Desc: '42/42 checks passed',
      step2Title: 'Security Scan',
      step2Desc: '0 critical CVEs',
      step3Title: 'Canary Rollout',
      step3Desc: 'Monitoring error budget',
      step4Title: 'Production Live',
      step4Desc: 'Full traffic promotion',
      trafficSplit: 'Canary Traffic Split:',
      hint: 'Click any step or use controls to simulate rollout progress',
      prevStage: 'Previous Stage',
      promoteStage: 'Promote Stage',
    },
    tabs: {
      services: 'Services & Deployments',
      settings: 'Release Settings',
      runbooks: 'Runbooks & Quotas',
    },
    services: {
      searchPlaceholder: 'Search service, owner, version...',
      allEnvs: 'All environments',
      compact: 'Compact',
      normal: 'Normal',
      selectedCount: 'selected',
      restartSelected: 'Restart Selected',
      queryPrefix: 'Query',
      envPrefix: 'Env',
      syncing: 'Syncing cluster state...',
      emptyTitle: 'No matching services',
      emptyDesc: 'Try clearing your search query or switching the environment filter.',
      resetFilters: 'Reset Filters',
      colService: 'Service',
      colEnv: 'Environment',
      colHealth: 'Health',
      colCpu: 'CPU Load',
      colReplicas: 'Replicas',
      colOwner: 'Owner',
      colActions: 'Actions',
      actionInspect: 'Inspect Service',
      actionRestart: 'Rolling Restart',
      actionRollback: 'Rollback Version',
    },
    envs: {
      production: 'production',
      staging: 'staging',
      dev: 'dev',
    },
    statuses: {
      healthy: 'healthy',
      degraded: 'degraded',
      deploying: 'deploying',
    },
    settings: {
      rolloutStrategy: 'Rollout Strategy',
      canary: 'Canary',
      blueGreen: 'Blue / Green',
      rolling: 'Rolling',
      maxReplicas: 'Max Replicas Per Service',
      targetRegions: 'Target Regions',
      cpuThreshold: 'CPU Alert Threshold',
      safeguards: 'Deployment Safeguards',
      reqSmoke: 'Require smoke tests',
      autoRollback: 'Auto-rollback on 5xx spike',
      peerApproval: 'Require peer approval',
      changelogLabel: 'Default Changelog Template',
      changelogRequired: 'Changelog template is required',
      autoScaleOn: 'Auto-Scale Enabled',
      autoScaleOff: 'Auto-Scale Paused',
      maintenanceOn: 'Maintenance Mode On',
      maintenanceOff: 'Maintenance Mode Off',
      savePolicy: 'Save Policy',
      reset: 'Reset',
    },
    runbooks: {
      heading: 'Incident Runbooks',
      r1Title: '1. Immediate Canary Rollback Procedure',
      r1Body:
        'Shift canary weight back to 0% using the pipeline slider, then trigger Rolling Restart or Rollback Version from the service action menu.',
      r2Title: '2. High CPU / Memory Saturation Triage',
      r2Body:
        'Click any degraded service row to open the Inspector drawer, increase replica count, and verify downstream database connection pools.',
      r3Title: '3. Multi-Region Failover Checklist',
      r3Body:
        'Confirm Target Regions in Release Settings include at least two availability zones before draining primary ingress nodes.',
      quotasHeading: 'Cluster Capacity Quotas',
      vcpu: 'Compute vCPU Usage',
      vcpuUnit: '64 / 100 cores',
      memory: 'Memory Allocation',
      memoryUnit: '78 / 100 GiB',
      storage: 'Artifact Storage',
      storageUnit: '41 / 100 TB',
    },
    deployModal: {
      title: 'New Service Deployment',
      confirm: 'Deploy Service',
      serviceLabel: 'Service Name',
      servicePlaceholder: 'e.g. recommendation-api',
      serviceRequired: 'Service name is required',
      serviceMin: 'Must be at least 3 characters',
      versionLabel: 'Version Tag',
      versionRequired: 'Version tag is required',
      envLabel: 'Environment',
      replicasLabel: 'Initial Replicas',
      notesLabel: 'Release Notes',
      notesPlaceholder: 'Summary of changes...',
      smokeCheck: 'Run automated smoke tests on startup',
    },
    inspector: {
      title: 'Service Inspector',
      runtimeMetrics: 'Runtime Metrics',
      cpuUtil: 'CPU Utilization',
      memUtil: 'Memory Utilization',
      scaleReplicas: 'Scale Replicas',
      close: 'Close',
      restart: 'Trigger Restart',
    },
    toasts: {
      refreshed: 'Metrics refreshed for {tf} window',
      purged: 'Stale edge caches queued for purge',
      exported: 'Generated {fmt} export',
      restartedOne: 'Rolling restart triggered for {name}',
      rolledBack: 'Rolled back {name} to previous stable build',
      restartedMany: 'Restarted {count} selected service(s)',
      deployed: 'Deployment started for {name} ({ver})',
      settingsError: 'Please fix settings validation errors before saving',
      settingsSaved: 'Saved {strategy} rollout policy across {count} region(s)',
      promoted: 'Promoted release to next stage',
    },
  },
  gallery: {
    basic: {
      buttonsTitle: 'Buttons & Button Group',
      buttonsSub: 'Variants, sizes, shapes, and loading states',
      primary: 'Primary',
      secondary: 'Secondary',
      outline: 'Outline',
      ghost: 'Ghost',
      danger: 'Danger',
      link: 'Link',
      small: 'Small',
      medium: 'Medium',
      large: 'Large',
      rounded: 'Rounded',
      saving: 'Saving...',
      clickToLoad: 'Click to Load',
      disabled: 'Disabled',
      day: 'Day',
      week: 'Week',
      month: 'Month',
      iconsTitle: 'Icons',
      iconsSub: 'Built-in crisp 24px SVG stroke icons',
      cardTitle: 'Card, Divider & Space',
      cardSub: 'Layout containers and separators',
      cardBody: 'Compact card content with a divider below.',
      section: 'Section',
      left: 'Left',
      middle: 'Middle',
      right: 'Right',
      cancel: 'Cancel',
      apply: 'Apply',
    },
    form: {
      title: 'Inputs & Form Validation',
      subtitle: 'Live QCForm + QCFormItem validation with controls',
      username: 'Username',
      usernameHelp: '3+ characters',
      usernamePlaceholder: 'Enter username',
      usernameRequired: 'Username is required',
      usernameMin: 'At least 3 characters',
      password: 'Password',
      passwordPlaceholder: 'Enter password',
      passwordRequired: 'Password is required',
      passwordMin: 'At least 6 characters',
      role: 'Role',
      seats: 'Seats',
      bio: 'Bio',
      bioPlaceholder: 'Tell us about your team...',
      skills: 'Skills',
      plan: 'Plan',
      free: 'Free',
      pro: 'Pro',
      team: 'Team',
      emailAlerts: 'Email Alerts',
      on: 'On',
      off: 'Off',
      threshold: 'Threshold',
      submit: 'Validate & Submit',
      reset: 'Reset',
      submitted: 'Submitted profile for {name}',
      fixErrors: 'Please fix the highlighted validation errors.',
    },
    data: {
      badgesTitle: 'Badges, Tags, Avatars & Progress',
      inbox: 'Inbox',
      updates: 'Updates',
      defaultTag: 'Default',
      primaryTag: 'Primary',
      successTag: 'Success',
      warningTag: 'Warning',
      closableTag: 'Closable',
      tabsTitle: 'Tabs, Table, Collapse & Skeleton',
      tabTable: 'Data Table',
      tabCollapse: 'Collapse',
      tabSkeleton: 'Skeleton & Empty',
      colComponent: 'Component',
      colCategory: 'Category',
      colStatus: 'Status',
      colBundle: 'Bundle',
      stable: 'Stable',
      q1: 'What is QCUI Vue?',
      a1: 'A lightweight, compact, TypeScript-first Vue 3 component library with built-in dark mode and CSS custom property tokens.',
      q2: 'Does it support tree-shaking?',
      a2: 'Yes. Import individual components directly or install the full plugin via app.use(qcui).',
      loading: 'Loading',
      loaded: 'Loaded',
      emptyTitle: 'All caught up',
      emptyDesc: 'No pending tasks remain in your queue.',
    },
    nav: {
      menuTitle: 'Sidebar Menu (QCMenu)',
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      treeTitle: 'Tree Menu (QCTree)',
      treeFilter: 'Filter tree nodes...',
      breadcrumbTitle: 'Breadcrumb & Dropdown',
      actions: 'Actions',
      paginationTitle: 'Pagination',
      stepsTitle: 'Steps',
      prev: 'Prev',
      next: 'Next',
      selectedAction: 'Selected action: {key}',
    },
    feedback: {
      alertsTitle: 'Alerts',
      infoTitle: 'Info',
      infoDesc: 'QCUI uses CSS variables for easy theming.',
      successTitle: 'Success',
      successDesc: 'Library bundle built successfully.',
      warningTitle: 'Warning',
      warningDesc: 'Remember to import qcui-vue/style.css.',
      errorTitle: 'Error',
      errorDesc: 'Connection failed. Please retry.',
      overlaysTitle: 'Modal, Drawer, Tooltip, Popover & Toast',
      openModal: 'Open Modal',
      openDrawer: 'Open Drawer',
      triggerToast: 'Trigger Toast',
      toastMsg: 'Saved changes!',
      toastTitle: 'Success',
      hoverTooltip: 'Hover Tooltip',
      tooltipHint: 'Helpful tooltip hint',
      clickPopover: 'Click Popover',
      popoverTitle: 'Popover Title',
      popoverContent: 'Rich contextual content inside a popover.',
      spinnerTitle: 'Spinner Overlay',
      spinnerLabel: 'Loading data...',
      wrappedContent: 'Wrapped panel content',
      stopLoading: 'Stop Loading',
      startLoading: 'Start Loading',
      modalTitle: 'Confirm Action',
      modalBody: 'Are you sure you want to deploy this component update?',
      modalConfirmed: 'Confirmed!',
      drawerTitle: 'Inspector Drawer',
      drawerBody: 'Side panel content with Escape key and backdrop dismissal.',
      close: 'Close',
    },
  },
}

const zhCNDemo: DemoMessages = {
  app: {
    badge: '44 个组件',
    dashboard: '控制台',
    gallery: '组件画廊',
    filterSections: '筛选分类...',
    light: '浅色',
    dark: '深色',
    nav: {
      all: '全部组件',
      basic: '基础与布局',
      form: '表单与输入',
      data: '数据展示',
      navigation: '导航组件',
      feedback: '反馈与浮层',
    },
  },
  dash: {
    sidebarTitle: '导航菜单',
    expandSidebar: '展开侧边栏',
    collapseSidebar: '收起侧边栏',
    clusterTree: '集群拓扑树',
    filterClusterTree: '筛选集群节点...',
    menu: {
      overview: '总览',
      deployments: '部署管理',
      allServices: '全部服务',
      production: '生产环境',
      staging: '预发布环境',
      development: '开发环境',
      operations: '运维中心',
      releasePolicy: '发布策略',
      runbooksQuotas: '应急手册与配额',
    },
    tree: {
      prodCluster: '生产集群',
      stageCluster: '预发布集群',
      devCluster: '开发集群',
    },
    breadcrumb: {
      workspace: '工作区',
      production: '生产环境',
      releaseDashboard: '发布控制台',
      prodServices: '生产环境服务',
      stageServices: '预发布环境服务',
      devServices: '开发环境服务',
      releaseSettings: '发布策略设置',
      runbooksQuotas: '应急手册与配额',
    },
    toolbar: {
      alerts: '告警',
      recentEvents: '近期事件',
      export: '导出',
      exportCsv: '导出 CSV 报表',
      exportJson: '下载 JSON 快照',
      purgeCaches: '清理过期缓存',
      refresh: '刷新',
      refreshTooltip: '刷新遥测指标',
      newDeployment: '新建部署',
    },
    alerts: {
      maintenanceTitle: '维护模式已开启',
      maintenanceDesc: '自动发布到生产环境已暂停，请在“发布策略”中关闭维护模式。',
      canaryTitle: '灰度发布进行中',
      canaryDesc: 'search-indexer v4.0.0-rc2 正在承接灰度流量，请在全量发布前观察延迟指标。',
    },
    kpi: {
      overviewTitle: '集群概览',
      skeletonOn: '骨架屏开启',
      skeletonOff: '骨架屏关闭',
      activeServices: '活跃服务数',
      healthy: '健康',
      degraded: '降级',
      deploying: '发布中',
      clusterSla: '集群 SLA',
      targetSla: '目标 99.90%',
      healthRolloutRate: '健康与发布成功率',
      estimatedCompute: '预估计算费用',
      deploymentsIn: '次部署 /',
    },
    pipeline: {
      title: '当前发布流水线',
      canaryBadge: '灰度',
      step1Title: '构建与测试',
      step1Desc: '42/42 项检查通过',
      step2Title: '安全扫描',
      step2Desc: '0 个高危漏洞',
      step3Title: '灰度发布',
      step3Desc: '监控错误预算中',
      step4Title: '生产全量',
      step4Desc: '全量流量切换',
      trafficSplit: '灰度流量比例：',
      hint: '点击任意步骤或使用按钮模拟发布进度',
      prevStage: '上一阶段',
      promoteStage: '推进下一阶段',
    },
    tabs: {
      services: '服务与部署',
      settings: '发布策略',
      runbooks: '应急手册与配额',
    },
    services: {
      searchPlaceholder: '搜索服务、负责人、版本...',
      allEnvs: '全部环境',
      compact: '紧凑',
      normal: '标准',
      selectedCount: '已选',
      restartSelected: '重启所选',
      queryPrefix: '搜索',
      envPrefix: '环境',
      syncing: '正在同步集群状态...',
      emptyTitle: '暂无匹配服务',
      emptyDesc: '请尝试清空搜索关键字或切换环境筛选条件。',
      resetFilters: '重置筛选',
      colService: '服务名称',
      colEnv: '环境',
      colHealth: '健康状态',
      colCpu: 'CPU 负载',
      colReplicas: '副本数',
      colOwner: '负责人',
      colActions: '操作',
      actionInspect: '查看详情',
      actionRestart: '滚动重启',
      actionRollback: '版本回滚',
    },
    envs: {
      production: '生产',
      staging: '预发布',
      dev: '开发',
    },
    statuses: {
      healthy: '健康',
      degraded: '降级',
      deploying: '发布中',
    },
    settings: {
      rolloutStrategy: '发布策略',
      canary: '灰度发布',
      blueGreen: '蓝绿部署',
      rolling: '滚动更新',
      maxReplicas: '单服务最大副本数',
      targetRegions: '目标区域',
      cpuThreshold: 'CPU 告警阈值',
      safeguards: '发布安全护栏',
      reqSmoke: '要求冒烟测试通过',
      autoRollback: '5xx 异常自动回滚',
      peerApproval: '需要同行评审批准',
      changelogLabel: '默认变更日志模板',
      changelogRequired: '请输入变更日志模板',
      autoScaleOn: '自动扩缩容已开启',
      autoScaleOff: '自动扩缩容已暂停',
      maintenanceOn: '维护模式已开启',
      maintenanceOff: '维护模式已关闭',
      savePolicy: '保存策略',
      reset: '重置',
    },
    runbooks: {
      heading: '故障应急手册',
      r1Title: '1. 灰度紧急回滚流程',
      r1Body: '使用流水线滑块将灰度权重调回 0%，然后在服务操作菜单中触发“滚动重启”或“版本回滚”。',
      r2Title: '2. CPU / 内存高负载排查',
      r2Body: '点击降级服务行打开右侧详情抽屉，增加副本数量并核查下游数据库连接池状态。',
      r3Title: '3. 多区域容灾切换清单',
      r3Body: '在排空主入口节点前，确认“发布策略”中的目标区域至少包含两个可用区。',
      quotasHeading: '集群资源配额',
      vcpu: '计算 vCPU 使用量',
      vcpuUnit: '64 / 100 核',
      memory: '内存分配',
      memoryUnit: '78 / 100 GiB',
      storage: '制品存储',
      storageUnit: '41 / 100 TB',
    },
    deployModal: {
      title: '新建服务部署',
      confirm: '开始部署',
      serviceLabel: '服务名称',
      servicePlaceholder: '例如 recommendation-api',
      serviceRequired: '服务名称为必填项',
      serviceMin: '至少输入 3 个字符',
      versionLabel: '版本标签',
      versionRequired: '版本标签为必填项',
      envLabel: '目标环境',
      replicasLabel: '初始副本数',
      notesLabel: '发布说明',
      notesPlaceholder: '填写本次变更摘要...',
      smokeCheck: '启动后自动运行冒烟测试',
    },
    inspector: {
      title: '服务详情检查器',
      runtimeMetrics: '运行时指标',
      cpuUtil: 'CPU 使用率',
      memUtil: '内存使用率',
      scaleReplicas: '调整副本数',
      close: '关闭',
      restart: '触发重启',
    },
    toasts: {
      refreshed: '已刷新 {tf} 时间窗口的指标',
      purged: '已将过期边缘缓存加入清理队列',
      exported: '已生成 {fmt} 导出文件',
      restartedOne: '已触发 {name} 的滚动重启',
      rolledBack: '已将 {name} 回滚至上一个稳定版本',
      restartedMany: '已重启 {count} 个所选服务',
      deployed: '已启动 {name} ({ver}) 的部署任务',
      settingsError: '保存前请先修正表单校验错误',
      settingsSaved: '已在 {count} 个区域保存 {strategy} 发布策略',
      promoted: '已推进至下一发布阶段',
    },
  },
  gallery: {
    basic: {
      buttonsTitle: '按钮与按钮组',
      buttonsSub: '变体、尺寸、形状与加载状态',
      primary: '主要按钮',
      secondary: '次要按钮',
      outline: '描边按钮',
      ghost: '幽灵按钮',
      danger: '危险按钮',
      link: '链接按钮',
      small: '小尺寸',
      medium: '默认尺寸',
      large: '大尺寸',
      rounded: '圆角按钮',
      saving: '保存中...',
      clickToLoad: '点击加载',
      disabled: '禁用状态',
      day: '日',
      week: '周',
      month: '月',
      iconsTitle: '图标库',
      iconsSub: '内置清晰的 24px 描边 SVG 图标',
      cardTitle: '卡片、分割线与间距',
      cardSub: '布局容器与分隔组件',
      cardBody: '紧凑卡片内容与下方分割线示例。',
      section: '分组',
      left: '左侧',
      middle: '中间',
      right: '右侧',
      cancel: '取消',
      apply: '应用',
    },
    form: {
      title: '输入框与表单校验',
      subtitle: '实时 QCForm + QCFormItem 联动校验示例',
      username: '用户名',
      usernameHelp: '至少 3 个字符',
      usernamePlaceholder: '请输入用户名',
      usernameRequired: '用户名为必填项',
      usernameMin: '至少 3 个字符',
      password: '密码',
      passwordPlaceholder: '请输入密码',
      passwordRequired: '密码为必填项',
      passwordMin: '至少 6 个字符',
      role: '角色',
      seats: '席位数',
      bio: '简介',
      bioPlaceholder: '介绍一下你的团队...',
      skills: '技能栈',
      plan: '套餐方案',
      free: '免费版',
      pro: '专业版',
      team: '团队版',
      emailAlerts: '邮件通知',
      on: '开启',
      off: '关闭',
      threshold: '阈值',
      submit: '校验并提交',
      reset: '重置',
      submitted: '已提交 {name} 的资料',
      fixErrors: '请修正高亮显示的校验错误。',
    },
    data: {
      badgesTitle: '徽标、标签、头像与进度条',
      inbox: '收件箱',
      updates: '更新',
      defaultTag: '默认',
      primaryTag: '主要',
      successTag: '成功',
      warningTag: '警告',
      closableTag: '可关闭',
      tabsTitle: '标签页、表格、折叠面板与骨架屏',
      tabTable: '数据表格',
      tabCollapse: '折叠面板',
      tabSkeleton: '骨架屏与空状态',
      colComponent: '组件名称',
      colCategory: '分类',
      colStatus: '状态',
      colBundle: '体积',
      stable: '稳定',
      q1: '什么是 QCUI Vue？',
      a1: '轻量、紧凑、TypeScript 优先的 Vue 3 组件库，内置深色模式和 CSS 变量主题系统。',
      q2: '是否支持按需引入（Tree-shaking）？',
      a2: '支持，可直接按需导入单个组件，或通过 app.use(qcui) 全局注册。',
      loading: '加载中',
      loaded: '已加载',
      emptyTitle: '全部处理完成',
      emptyDesc: '当前队列中没有待办任务。',
    },
    nav: {
      menuTitle: '侧边导航菜单 (QCMenu)',
      collapsed: '收起',
      expanded: '展开',
      treeTitle: '树形菜单 (QCTree)',
      treeFilter: '筛选树节点...',
      breadcrumbTitle: '面包屑与下拉菜单',
      actions: '操作',
      paginationTitle: '分页器',
      stepsTitle: '步骤条',
      prev: '上一步',
      next: '下一步',
      selectedAction: '已选择操作：{key}',
    },
    feedback: {
      alertsTitle: '警告提示 (QCAlert)',
      infoTitle: '信息',
      infoDesc: 'QCUI 使用 CSS 变量实现灵活主题定制。',
      successTitle: '成功',
      successDesc: '组件库产物构建成功。',
      warningTitle: '警告',
      warningDesc: '请记得引入 qcui-vue/style.css 样式文件。',
      errorTitle: '错误',
      errorDesc: '连接失败，请重试。',
      overlaysTitle: '对话框、抽屉、文字提示、气泡与通知',
      openModal: '打开对话框',
      openDrawer: '打开抽屉',
      triggerToast: '触发通知',
      toastMsg: '已保存更改！',
      toastTitle: '成功',
      hoverTooltip: '悬停提示',
      tooltipHint: '这是一条提示信息',
      clickPopover: '点击气泡',
      popoverTitle: '气泡标题',
      popoverContent: '气泡卡片中的丰富上下文内容。',
      spinnerTitle: '加载遮罩 (QCSpinner)',
      spinnerLabel: '正在加载数据...',
      wrappedContent: '被加载遮罩包裹的内容区域',
      stopLoading: '停止加载',
      startLoading: '开始加载',
      modalTitle: '确认操作',
      modalBody: '确定要部署此次组件更新吗？',
      modalConfirmed: '已确认！',
      drawerTitle: '详情抽屉',
      drawerBody: '支持按 Esc 键或点击遮罩关闭的侧边面板。',
      close: '关闭',
    },
  },
}

const zhTWDemo: DemoMessages = {
  ...zhCNDemo,
  app: {
    badge: '44 個元件',
    dashboard: '控制台',
    gallery: '元件畫廊',
    filterSections: '篩選分類...',
    light: '淺色',
    dark: '深色',
    nav: {
      all: '全部元件',
      basic: '基礎與佈局',
      form: '表單與輸入',
      data: '資料展示',
      navigation: '導覽元件',
      feedback: '回饋與浮層',
    },
  },
  dash: {
    ...zhCNDemo.dash,
    sidebarTitle: '導覽選單',
    expandSidebar: '展開側邊欄',
    collapseSidebar: '收合側邊欄',
    clusterTree: '叢集拓撲樹',
    filterClusterTree: '篩選叢集節點...',
    menu: {
      overview: '總覽',
      deployments: '部署管理',
      allServices: '全部服務',
      production: '正式環境',
      staging: '預發佈環境',
      development: '開發環境',
      operations: '維運中心',
      releasePolicy: '發佈策略',
      runbooksQuotas: '應急手冊與配額',
    },
    tree: {
      prodCluster: '正式叢集',
      stageCluster: '預發佈叢集',
      devCluster: '開發叢集',
    },
    breadcrumb: {
      workspace: '工作區',
      production: '正式環境',
      releaseDashboard: '發佈控制台',
      prodServices: '正式環境服務',
      stageServices: '預發佈環境服務',
      devServices: '開發環境服務',
      releaseSettings: '發佈策略設定',
      runbooksQuotas: '應急手冊與配額',
    },
    toolbar: {
      alerts: '告警',
      recentEvents: '近期事件',
      export: '匯出',
      exportCsv: '匯出 CSV 報表',
      exportJson: '下載 JSON 快照',
      purgeCaches: '清理過期快取',
      refresh: '重新整理',
      refreshTooltip: '重新整理遙測指標',
      newDeployment: '新增部署',
    },
    tabs: {
      services: '服務與部署',
      settings: '發佈策略',
      runbooks: '應急手冊與配額',
    },
    services: {
      ...zhCNDemo.dash.services,
      searchPlaceholder: '搜尋服務、負責人、版本...',
      allEnvs: '全部環境',
      compact: '緊湊',
      normal: '標準',
      selectedCount: '已選',
      restartSelected: '重啟所選',
      emptyTitle: '尚無符合服務',
      resetFilters: '重設篩選',
      colService: '服務名稱',
      colEnv: '環境',
      colHealth: '健康狀態',
      colCpu: 'CPU 負載',
      colReplicas: '副本數',
      colOwner: '負責人',
      colActions: '操作',
    },
    envs: { production: '正式', staging: '預發佈', dev: '開發' },
    statuses: { healthy: '健康', degraded: '降級', deploying: '發佈中' },
  },
}

const jaJPDemo: DemoMessages = {
  ...enUSDemo,
  app: {
    badge: '44 コンポーネント',
    dashboard: 'ダッシュボード',
    gallery: 'ギャラリー',
    filterSections: 'セクションを検索...',
    light: 'ライト',
    dark: 'ダーク',
    nav: {
      all: 'すべて',
      basic: '基本・レイアウト',
      form: 'フォーム・入力',
      data: 'データ表示',
      navigation: 'ナビゲーション',
      feedback: 'フィードバック',
    },
  },
  dash: {
    ...enUSDemo.dash,
    sidebarTitle: 'ナビゲーション',
    expandSidebar: 'サイドバーを展開',
    collapseSidebar: 'サイドバーを折りたたむ',
    clusterTree: 'クラスターツリー',
    filterClusterTree: 'ツリーを検索...',
    menu: {
      overview: '概要',
      deployments: 'デプロイ',
      allServices: '全サービス',
      production: '本番環境',
      staging: 'ステージング',
      development: '開発環境',
      operations: '運用管理',
      releasePolicy: 'リリースポリシー',
      runbooksQuotas: '手順書とクォータ',
    },
    tree: {
      prodCluster: '本番クラスター',
      stageCluster: 'ステージングクラスター',
      devCluster: '開発クラスター',
    },
    breadcrumb: {
      workspace: 'ワークスペース',
      production: '本番環境',
      releaseDashboard: 'リリースダッシュボード',
      prodServices: '本番サービス',
      stageServices: 'ステージングサービス',
      devServices: '開発サービス',
      releaseSettings: 'リリース設定',
      runbooksQuotas: '手順書とクォータ',
    },
    toolbar: {
      alerts: 'アラート',
      recentEvents: '最近のイベント',
      export: 'エクスポート',
      exportCsv: 'CSV レポート出力',
      exportJson: 'JSON スナップショット',
      purgeCaches: 'キャッシュを削除',
      refresh: '更新',
      refreshTooltip: 'テレメトリを更新',
      newDeployment: '新規デプロイ',
    },
    alerts: {
      maintenanceTitle: 'メンテナンスモード有効',
      maintenanceDesc: 'メンテナンスモードが解除されるまで本番昇格は一時停止されます。',
      canaryTitle: 'カナリアリリース実行中',
      canaryDesc: 'search-indexer v4.0.0-rc2 にカナリアトラフィックが流れています。',
    },
    kpi: {
      overviewTitle: 'クラスター概要',
      skeletonOn: 'スケルトン ON',
      skeletonOff: 'スケルトン OFF',
      activeServices: '稼働サービス',
      healthy: '正常',
      degraded: '低下',
      deploying: 'デプロイ中',
      clusterSla: 'クラスター SLA',
      targetSla: '目標 99.90%',
      healthRolloutRate: '正常・成功率',
      estimatedCompute: '推定コンピュート費',
      deploymentsIn: '件のデプロイ /',
    },
    pipeline: {
      title: 'リリースライン',
      canaryBadge: 'カナリア',
      step1Title: 'ビルド＆テスト',
      step1Desc: '42/42 チェック合格',
      step2Title: 'セキュリティスキャン',
      step2Desc: '重大な脆弱性 0 件',
      step3Title: 'カナリア展開',
      step3Desc: 'エラーバジェット監視中',
      step4Title: '本番公開',
      step4Desc: '100% トラフィック切替',
      trafficSplit: 'カナリア比率:',
      hint: 'ステップをクリックして進行状況をシミュレート',
      prevStage: '前のステージ',
      promoteStage: '次のステージへ',
    },
    tabs: {
      services: 'サービス一覧',
      settings: 'リリース設定',
      runbooks: '手順書とクォータ',
    },
    services: {
      ...enUSDemo.dash.services,
      searchPlaceholder: 'サービス名・担当者・バージョン...',
      allEnvs: 'すべての環境',
      compact: 'コンパクト',
      normal: '標準',
      selectedCount: '件選択',
      restartSelected: '選択を再起動',
      emptyTitle: '該当するサービスがありません',
      resetFilters: 'リセット',
      colService: 'サービス',
      colEnv: '環境',
      colHealth: '状態',
      colCpu: 'CPU 負荷',
      colReplicas: 'レプリカ',
      colOwner: '担当者',
      colActions: '操作',
      actionInspect: '詳細を見る',
      actionRestart: 'ローリング再起動',
      actionRollback: 'ロールバック',
    },
    envs: { production: '本番', staging: 'ステージング', dev: '開発' },
    statuses: { healthy: '正常', degraded: '低下', deploying: '展開中' },
    settings: {
      ...enUSDemo.dash.settings,
      rolloutStrategy: 'ロールアウト戦略',
      canary: 'カナリア',
      blueGreen: 'ブルー / グリーン',
      rolling: 'ローリング',
      maxReplicas: '最大レプリカ数',
      targetRegions: '対象リージョン',
      cpuThreshold: 'CPU アラート閾値',
      savePolicy: 'ポリシーを保存',
      reset: 'リセット',
    },
    deployModal: {
      ...enUSDemo.dash.deployModal,
      title: '新規サービスデプロイ',
      confirm: 'デプロイ実行',
      serviceLabel: 'サービス名',
      versionLabel: 'バージョン',
      envLabel: '環境',
      replicasLabel: '初期レプリカ数',
      notesLabel: 'リリースノート',
    },
    inspector: {
      title: 'サービスインスペクター',
      runtimeMetrics: 'ランタイム指標',
      cpuUtil: 'CPU 使用率',
      memUtil: 'メモリ使用率',
      scaleReplicas: 'レプリカ数調整',
      close: '閉じる',
      restart: '再起動を実行',
    },
  },
}

const koKRDemo: DemoMessages = {
  ...enUSDemo,
  app: {
    badge: '44개 컴포넌트',
    dashboard: '대시보드',
    gallery: '컴포넌트 갤러리',
    filterSections: '섹션 필터링...',
    light: '라이트',
    dark: '다크',
    nav: {
      all: '전체 컴포넌트',
      basic: '기본 및 레이아웃',
      form: '폼 및 입력',
      data: '데이터 표시',
      navigation: '네비게이션',
      feedback: '피드백 및 오버레이',
    },
  },
  dash: {
    ...enUSDemo.dash,
    sidebarTitle: '탐색 메뉴',
    expandSidebar: '사이드바 펼치기',
    collapseSidebar: '사이드바 접기',
    clusterTree: '클러스터 트리',
    filterClusterTree: '클러스터 노드 검색...',
    menu: {
      overview: '개요',
      deployments: '배포 관리',
      allServices: '전체 서비스',
      production: '프로덕션',
      staging: '스테이징',
      development: '개발',
      operations: '운영 센터',
      releasePolicy: '배포 정책',
      runbooksQuotas: '런북 및 할당량',
    },
    tree: {
      prodCluster: '프로덕션 클러스터',
      stageCluster: '스테이징 클러스터',
      devCluster: '개발 클러스터',
    },
    breadcrumb: {
      workspace: '워크스페이스',
      production: '프로덕션',
      releaseDashboard: '릴리스 대시보드',
      prodServices: '프로덕션 서비스',
      stageServices: '스테이징 서비스',
      devServices: '개발 서비스',
      releaseSettings: '릴리스 설정',
      runbooksQuotas: '런북 및 할당량',
    },
    toolbar: {
      alerts: '알림',
      recentEvents: '최근 이벤트',
      export: '내보내기',
      exportCsv: 'CSV 리포트',
      exportJson: 'JSON 스냅샷',
      purgeCaches: '캐시 정리',
      refresh: '새로고침',
      refreshTooltip: '지표 새로고침',
      newDeployment: '새 배포',
    },
    kpi: {
      ...enUSDemo.dash.kpi,
      overviewTitle: '클러스터 개요',
      skeletonOn: '스켈레톤 켜짐',
      skeletonOff: '스켈레톤 꺼짐',
      activeServices: '활성 서비스',
      healthy: '정상',
      degraded: '저하',
      deploying: '배포 중',
      clusterSla: '클러스터 SLA',
      healthRolloutRate: '정상 및 배포율',
      estimatedCompute: '예상 컴퓨팅 비용',
    },
    tabs: {
      services: '서비스 및 배포',
      settings: '릴리스 설정',
      runbooks: '런북 및 할당량',
    },
    services: {
      ...enUSDemo.dash.services,
      searchPlaceholder: '서비스, 담당자, 버전 검색...',
      allEnvs: '모든 환경',
      compact: '좁게',
      normal: '보통',
      selectedCount: '선택됨',
      restartSelected: '선택 재시작',
      colService: '서비스',
      colEnv: '환경',
      colHealth: '상태',
      colCpu: 'CPU 부하',
      colReplicas: '레플리카',
      colOwner: '담당자',
      colActions: '작업',
    },
    envs: { production: '프로덕션', staging: '스테이징', dev: '개발' },
    statuses: { healthy: '정상', degraded: '저하', deploying: '배포 중' },
  },
}

const esESDemo: DemoMessages = {
  ...enUSDemo,
  app: {
    badge: '44 Componentes',
    dashboard: 'Panel',
    gallery: 'Galería',
    filterSections: 'Filtrar secciones...',
    light: 'Claro',
    dark: 'Oscuro',
    nav: {
      all: 'Todos',
      basic: 'Básico y Diseño',
      form: 'Formularios',
      data: 'Datos',
      navigation: 'Navegación',
      feedback: 'Alertas y Modales',
    },
  },
  dash: {
    ...enUSDemo.dash,
    sidebarTitle: 'Navegación',
    clusterTree: 'Árbol del Clúster',
    filterClusterTree: 'Filtrar nodos...',
    menu: {
      overview: 'Resumen',
      deployments: 'Despliegues',
      allServices: 'Todos los Servicios',
      production: 'Producción',
      staging: 'Preproducción',
      development: 'Desarrollo',
      operations: 'Operaciones',
      releasePolicy: 'Política de Despliegue',
      runbooksQuotas: 'Guías y Cuotas',
    },
    tree: {
      prodCluster: 'Clúster Producción',
      stageCluster: 'Clúster Preproducción',
      devCluster: 'Clúster Desarrollo',
    },
    breadcrumb: {
      workspace: 'Espacio de trabajo',
      production: 'Producción',
      releaseDashboard: 'Panel de Despliegues',
      prodServices: 'Servicios Producción',
      stageServices: 'Servicios Preproducción',
      devServices: 'Servicios Desarrollo',
      releaseSettings: 'Configuración',
      runbooksQuotas: 'Guías y Cuotas',
    },
    toolbar: {
      alerts: 'Alertas',
      recentEvents: 'Eventos Recientes',
      export: 'Exportar',
      exportCsv: 'Exportar CSV',
      exportJson: 'Descargar JSON',
      purgeCaches: 'Limpiar caché',
      refresh: 'Actualizar',
      refreshTooltip: 'Actualizar métricas',
      newDeployment: 'Nuevo Despliegue',
    },
    tabs: {
      services: 'Servicios y Despliegues',
      settings: 'Configuración',
      runbooks: 'Guías y Cuotas',
    },
    services: {
      ...enUSDemo.dash.services,
      searchPlaceholder: 'Buscar servicio, dueño, versión...',
      allEnvs: 'Todos los entornos',
      compact: 'Compacto',
      normal: 'Normal',
      selectedCount: 'seleccionado(s)',
      restartSelected: 'Reiniciar',
      colService: 'Servicio',
      colEnv: 'Entorno',
      colHealth: 'Estado',
      colCpu: 'Carga CPU',
      colReplicas: 'Réplicas',
      colOwner: 'Responsable',
      colActions: 'Acciones',
    },
    envs: { production: 'producción', staging: 'preprod', dev: 'desarrollo' },
    statuses: { healthy: 'saludable', degraded: 'degradado', deploying: 'desplegando' },
  },
}

const frFRDemo: DemoMessages = {
  ...enUSDemo,
  app: {
    badge: '44 Composants',
    dashboard: 'Tableau de bord',
    gallery: 'Galerie',
    filterSections: 'Filtrer...',
    light: 'Clair',
    dark: 'Sombre',
    nav: {
      all: 'Tous',
      basic: 'Base & Mise en page',
      form: 'Formulaires',
      data: 'Affichage',
      navigation: 'Navigation',
      feedback: 'Alertes & Modales',
    },
  },
  dash: {
    ...enUSDemo.dash,
    sidebarTitle: 'Navigation',
    clusterTree: 'Arbre du Cluster',
    filterClusterTree: 'Filtrer les nœuds...',
    menu: {
      overview: 'Vue globale',
      deployments: 'Déploiements',
      allServices: 'Tous les services',
      production: 'Production',
      staging: 'Préproduction',
      development: 'Développement',
      operations: 'Opérations',
      releasePolicy: 'Politique de sortie',
      runbooksQuotas: 'Procédures & Quotas',
    },
    tree: {
      prodCluster: 'Cluster Production',
      stageCluster: 'Cluster Préproduction',
      devCluster: 'Cluster Développement',
    },
    breadcrumb: {
      workspace: 'Espace de travail',
      production: 'Production',
      releaseDashboard: 'Tableau des versions',
      prodServices: 'Services Production',
      stageServices: 'Services Préprod',
      devServices: 'Services Dév',
      releaseSettings: 'Paramètres',
      runbooksQuotas: 'Procédures & Quotas',
    },
    toolbar: {
      alerts: 'Alertes',
      recentEvents: 'Événements récents',
      export: 'Exporter',
      exportCsv: 'Exporter CSV',
      exportJson: 'Télécharger JSON',
      purgeCaches: 'Purger les caches',
      refresh: 'Actualiser',
      refreshTooltip: 'Actualiser les métriques',
      newDeployment: 'Nouveau Déploiement',
    },
    tabs: {
      services: 'Services & Déploiements',
      settings: 'Paramètres de sortie',
      runbooks: 'Procédures & Quotas',
    },
    services: {
      ...enUSDemo.dash.services,
      searchPlaceholder: 'Rechercher service, auteur...',
      allEnvs: 'Tous les environnements',
      compact: 'Compact',
      normal: 'Normal',
      selectedCount: 'sélectionné(s)',
      restartSelected: 'Redémarrer',
      colService: 'Service',
      colEnv: 'Environnement',
      colHealth: 'Santé',
      colCpu: 'Charge CPU',
      colReplicas: 'Réplicas',
      colOwner: 'Responsable',
      colActions: 'Actions',
    },
    envs: { production: 'production', staging: 'préprod', dev: 'dév' },
    statuses: { healthy: 'sain', degraded: 'dégradé', deploying: 'déploiement' },
  },
}

const deDEDemo: DemoMessages = {
  ...enUSDemo,
  app: {
    badge: '44 Komponenten',
    dashboard: 'Dashboard',
    gallery: 'Galerie',
    filterSections: 'Bereiche filtern...',
    light: 'Hell',
    dark: 'Dunkel',
    nav: {
      all: 'Alle',
      basic: 'Basis & Layout',
      form: 'Formulare',
      data: 'Datenanzeige',
      navigation: 'Navigation',
      feedback: 'Feedback & Overlays',
    },
  },
  dash: {
    ...enUSDemo.dash,
    sidebarTitle: 'Navigation',
    clusterTree: 'Cluster-Baum',
    filterClusterTree: 'Knoten filtern...',
    menu: {
      overview: 'Übersicht',
      deployments: 'Deployments',
      allServices: 'Alle Dienste',
      production: 'Produktion',
      staging: 'Staging',
      development: 'Entwicklung',
      operations: 'Betrieb',
      releasePolicy: 'Release-Richtlinie',
      runbooksQuotas: 'Runbooks & Quotas',
    },
    tree: {
      prodCluster: 'Produktions-Cluster',
      stageCluster: 'Staging-Cluster',
      devCluster: 'Entwicklungs-Cluster',
    },
    breadcrumb: {
      workspace: 'Arbeitsbereich',
      production: 'Produktion',
      releaseDashboard: 'Release-Dashboard',
      prodServices: 'Produktionsdienste',
      stageServices: 'Staging-Dienste',
      devServices: 'Entwicklungsdienste',
      releaseSettings: 'Release-Einstellungen',
      runbooksQuotas: 'Runbooks & Quotas',
    },
    toolbar: {
      alerts: 'Warnungen',
      recentEvents: 'Letzte Ereignisse',
      export: 'Exportieren',
      exportCsv: 'CSV-Bericht',
      exportJson: 'JSON-Snapshot',
      purgeCaches: 'Caches leeren',
      refresh: 'Aktualisieren',
      refreshTooltip: 'Metriken aktualisieren',
      newDeployment: 'Neues Deployment',
    },
    tabs: {
      services: 'Dienste & Deployments',
      settings: 'Einstellungen',
      runbooks: 'Runbooks & Quotas',
    },
    services: {
      ...enUSDemo.dash.services,
      searchPlaceholder: 'Dienst, Besitzer, Version...',
      allEnvs: 'Alle Umgebungen',
      compact: 'Kompakt',
      normal: 'Normal',
      selectedCount: 'ausgewählt',
      restartSelected: 'Neu starten',
      colService: 'Dienst',
      colEnv: 'Umgebung',
      colHealth: 'Zustand',
      colCpu: 'CPU-Last',
      colReplicas: 'Replikate',
      colOwner: 'Besitzer',
      colActions: 'Aktionen',
    },
    envs: { production: 'Produktion', staging: 'Staging', dev: 'Entwicklung' },
    statuses: { healthy: 'gesund', degraded: 'beeinträchtigt', deploying: 'wird ausgerollt' },
  },
}

const DEMO_LOCALES: Record<string, DemoMessages> = {
  'en-US': enUSDemo,
  'zh-CN': zhCNDemo,
  'zh-TW': zhTWDemo,
  'ja-JP': jaJPDemo,
  'ko-KR': koKRDemo,
  'es-ES': esESDemo,
  'fr-FR': frFRDemo,
  'de-DE': deDEDemo,
}

export function formatDemo(template: string, params?: Record<string, string | number>): string {
  if (!params) return template
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in params ? String(params[key]) : `{${key}}`,
  )
}

export function useDemoI18n() {
  const { localeName } = useLocale()
  const dm = computed<DemoMessages>(() => DEMO_LOCALES[localeName.value] ?? enUSDemo)
  return { dm, localeName, formatDemo }
}
