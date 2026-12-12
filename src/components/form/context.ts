import type { ComputedRef, InjectionKey } from 'vue'
import type { QCFormContext, QCFormItemContext } from './types'

export const FORM_KEY: InjectionKey<ComputedRef<QCFormContext>> = Symbol('qc-form')
export const FORM_ITEM_KEY: InjectionKey<ComputedRef<QCFormItemContext>> = Symbol('qc-form-item')
