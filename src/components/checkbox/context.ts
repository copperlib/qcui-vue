import type { ComputedRef, InjectionKey } from 'vue'
import type { QCSize } from '../../utils/types'

export type QCCheckboxValue = string | number | boolean

export interface QCCheckboxGroupContext {
  modelValue: ComputedRef<QCCheckboxValue[]>
  disabled: ComputedRef<boolean>
  size: ComputedRef<QCSize | undefined>
  min: ComputedRef<number | undefined>
  max: ComputedRef<number | undefined>
  toggleValue: (val: QCCheckboxValue) => void
}

export const CHECKBOX_GROUP_KEY: InjectionKey<QCCheckboxGroupContext> = Symbol('qc-checkbox-group')
