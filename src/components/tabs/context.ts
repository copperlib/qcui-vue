import type { ComputedRef, InjectionKey } from 'vue'

export type QCTabValue = string | number

export interface QCTabPaneMeta {
  name: QCTabValue
  label: string
  disabled: boolean
}

export interface QCTabsContext {
  activeName: ComputedRef<QCTabValue | undefined>
  registerPane: (pane: QCTabPaneMeta) => void
  unregisterPane: (name: QCTabValue) => void
  updatePane: (pane: QCTabPaneMeta) => void
}

export const TABS_KEY: InjectionKey<QCTabsContext> = Symbol('qc-tabs')
