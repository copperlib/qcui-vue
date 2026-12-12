import type { ComputedRef, InjectionKey } from 'vue'

export type QCCollapseKey = string | number

export interface QCCollapseContext {
  activeNames: ComputedRef<QCCollapseKey[]>
  toggleItem: (name: QCCollapseKey) => void
}

export const COLLAPSE_KEY: InjectionKey<QCCollapseContext> = Symbol('qc-collapse')
