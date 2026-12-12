import type { QCSize, QCValidationStatus } from '../../utils/types'

export type QCFormTrigger = 'blur' | 'change'

export interface QCFormRule {
  required?: boolean
  message?: string
  min?: number
  max?: number
  pattern?: RegExp
  trigger?: QCFormTrigger | QCFormTrigger[]
  validator?: (value: unknown, model: Record<string, unknown>) => boolean | string | Promise<boolean | string>
}

export type QCFormRules = Record<string, QCFormRule | QCFormRule[]>

export interface QCFormItemInstance {
  prop?: string
  validate: (trigger?: QCFormTrigger) => Promise<boolean>
  resetField: () => void
  clearValidate: () => void
}

export interface QCFormContext {
  model?: Record<string, unknown>
  rules?: QCFormRules
  labelWidth?: string | number
  labelPosition: 'left' | 'right' | 'top'
  size?: QCSize
  disabled: boolean
  registerItem: (item: QCFormItemInstance) => void
  unregisterItem: (item: QCFormItemInstance) => void
}

export interface QCFormItemContext {
  status: QCValidationStatus
  size?: QCSize
  disabled?: boolean
  onBlur: () => void
  onChange: () => void
}
