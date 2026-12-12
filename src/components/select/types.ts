export type QCSelectValue = string | number

export interface QCSelectOption {
  label: string
  value: QCSelectValue
  disabled?: boolean
}
