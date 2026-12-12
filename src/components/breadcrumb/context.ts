import type { ComputedRef, InjectionKey } from 'vue'

export interface QCBreadcrumbItemData {
  label: string
  href?: string
  disabled?: boolean
}

export interface QCBreadcrumbContext {
  separator: ComputedRef<string>
}

export const BREADCRUMB_KEY: InjectionKey<QCBreadcrumbContext> = Symbol('qc-breadcrumb')
