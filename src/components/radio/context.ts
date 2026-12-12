import type { ComputedRef, InjectionKey } from 'vue'
import type { QCSize } from '../../utils/types'

export type QCRadioValue = string | number | boolean

export interface QCRadioGroupContext {
  modelValue: ComputedRef<QCRadioValue | undefined>
  disabled: ComputedRef<boolean>
  size: ComputedRef<QCSize | undefined>
  variant: ComputedRef<'default' | 'button'>
  name: ComputedRef<string>
  selectValue: (val: QCRadioValue) => void
}

export const RADIO_GROUP_KEY: InjectionKey<QCRadioGroupContext> = Symbol('qc-radio-group')
