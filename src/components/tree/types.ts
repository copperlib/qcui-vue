import type { QCIconName } from '../icon/QCIcon.vue'

export type QCTreeKey = string | number

export interface QCTreeNodeData {
  key: QCTreeKey
  label: string
  icon?: QCIconName | string
  tag?: string
  disabled?: boolean
  children?: QCTreeNodeData[]
}
