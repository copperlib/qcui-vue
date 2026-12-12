import type { InjectionKey, ComputedRef } from 'vue'
import type { QCSize } from '../../utils/types'

export interface QCButtonGroupContext {
  size: ComputedRef<QCSize | undefined>
}

export const BUTTON_GROUP_KEY: InjectionKey<QCButtonGroupContext> = Symbol('qc-button-group')
