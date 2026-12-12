export type QCStepStatus = 'wait' | 'process' | 'finish' | 'error'

export interface QCStepItem {
  title: string
  description?: string
  status?: QCStepStatus
  disabled?: boolean
}
