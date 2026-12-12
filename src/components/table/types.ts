export type QCSortOrder = 'asc' | 'desc' | 'none'

export interface QCTableColumn {
  key: string
  title: string
  width?: string
  align?: 'left' | 'center' | 'right'
  sortable?: boolean
}

export interface QCSortChangePayload {
  key: string
  order: QCSortOrder
}
