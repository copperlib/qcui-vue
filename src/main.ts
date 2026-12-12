import type { Plugin } from 'vue'
import './styles/index.css'
import type {} from './global-components'

import { components } from './components'
import { toast, useToast } from './components/toast/toast'
import { setLocale, type QCLocale } from './locale'

export interface QCUIOptions {
  locale?: QCLocale | string
}

export const qcui: Plugin<[QCUIOptions?]> = {
  install(app, options) {
    if (options?.locale) {
      setLocale(options.locale)
    }
    Object.entries(components).forEach(([name, component]) => {
      app.component(name, component)
    })
    app.config.globalProperties.$toast = toast
  },
}

export default qcui

export * from './components'
export * from './locale'
export { toast, useToast }
export { useTheme } from './composables/useTheme'

export type {
  QCSize,
  QCStatus,
  QCValidationStatus,
  QCPlacement,
  QCDrawerPlacement,
  QCTheme,
} from './utils/types'
export type { QCIconName } from './components/icon/QCIcon.vue'
export type { QCButtonVariant } from './components/button/QCButton.vue'
export type { QCCheckboxValue } from './components/checkbox/context'
export type { QCRadioValue } from './components/radio/context'
export type { QCSwitchValue } from './components/switch/QCSwitch.vue'
export type { QCSelectOption, QCSelectValue } from './components/select/types'
export type {
  QCFormRule,
  QCFormRules,
  QCFormTrigger,
  QCFormItemInstance,
} from './components/form/types'
export type {
  QCTableColumn,
  QCSortOrder,
  QCSortChangePayload,
} from './components/table/types'
export type { QCTabValue } from './components/tabs/context'
export type { QCCollapseKey } from './components/collapse/context'
export type { QCBreadcrumbItemData } from './components/breadcrumb/context'
export type { QCDropdownItem } from './components/dropdown/types'
export type { QCStepItem, QCStepStatus } from './components/steps/types'
export type { QCMenuItem, QCMenuKey } from './components/menu/types'
export type { QCTreeNodeData, QCTreeKey } from './components/tree/types'
export type {
  QCToastOptions,
  QCToastPosition,
  QCToastRecord,
  QCToastType,
} from './components/toast/toast'
