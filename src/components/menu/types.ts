import type { QCIconName } from '../icon/QCIcon.vue'

export type QCMenuKey = string | number

export interface QCMenuItem {
  key: QCMenuKey
  label: string
  icon?: QCIconName | string
  badge?: string | number
  disabled?: boolean
  group?: boolean
  children?: QCMenuItem[]
}
