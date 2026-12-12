# Data Display Components

## `QCBadge`
- **Props**: `value?: number | string`, `max?: number` (`99`), `dot?: boolean`, `hidden?: boolean`, `variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'` (`'danger'`), `standalone?: boolean`
- **Slots**: `default`

## `QCTag`
- **Props**: `variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'` (`'default'`), `effect?: 'light' | 'solid' | 'outline'` (`'light'`), `size?: QCSize` (`'md'`), `closable?: boolean`, `round?: boolean`, `disabled?: boolean`
- **Events**: `close(event)`, `click(event)`

## `QCAvatar`
- **Props**: `src?: string`, `alt?: string`, `name?: string` (generates initials when no `src`), `size?: QCSize | number` (`'md'`), `shape?: 'circle' | 'square'` (`'circle'`), `color?: string`
- **Slots**: `default`

## `QCProgress`
- **Props**: `percentage?: number` (`0`), `type?: 'line' | 'circle'` (`'line'`), `status?: 'default' | 'success' | 'warning' | 'danger'` (`'default'`), `strokeWidth?: number`, `showText?: boolean` (`true`), `striped?: boolean`, `indeterminate?: boolean`, `size?: QCSize | number` (`'md'`), `format?: (percentage: number) => string`
- **Slots**: `default="{ percentage }"`

## `QCSkeleton`
- **Props**: `loading?: boolean` (`true`), `rows?: number` (`3`), `avatar?: boolean`, `title?: boolean` (`true`), `animated?: boolean` (`true`), `variant?: 'text' | 'rect' | 'circle'` (`'text'`), `width?: string`, `height?: string`
- **Slots**: `default` (rendered when `loading === false`)

## `QCEmpty`
- **Props**: `title?: string` (locale default), `description?: string`, `size?: QCSize` (`'md'`)
- **Slots**: `icon`, `default` (action buttons)

## `QCTable`
- **Props**: `columns: QCTableColumn[]` (`{ key: string; title: string; width?: string; align?: 'left' | 'center' | 'right'; sortable?: boolean }`), `data: Record<string, unknown>[]`, `rowKey?: string | ((row, index) => string | number)` (`'id'`), `striped?: boolean`, `bordered?: boolean`, `hoverable?: boolean` (`true`), `compact?: boolean`, `loading?: boolean`, `selectable?: boolean`, `selectedKeys?: Array<string | number>`, `emptyText?: string`
- **Slots**: `#header-{key}="{ column }"`, `#cell-{key}="{ row, value, index }"`, `#empty`
- **Events**: `sort-change({ key, order })`, `update:selectedKeys(keys)`, `row-click(row, index)`

## `QCTabs` & `QCTabPane`
- **QCTabs Props**: `modelValue?: string | number`, `variant?: 'line' | 'card' | 'pills'` (`'line'`), `size?: QCSize` (`'md'`), `stretch?: boolean`
- **QCTabs Events**: `update:modelValue(name)`, `change(name)`
- **QCTabPane Props**: `name: string | number`, `label: string`, `disabled?: boolean`, `lazy?: boolean`

## `QCCollapse` & `QCCollapseItem`
- **QCCollapse Props**: `modelValue?: QCCollapseKey | QCCollapseKey[]`, `accordion?: boolean`, `bordered?: boolean` (`true`)
- **QCCollapse Events**: `update:modelValue`, `change`
- **QCCollapseItem Props**: `name: QCCollapseKey`, `title?: string`, `disabled?: boolean`
- **QCCollapseItem Slots**: `title`, `default`

## `QCTree`
- **Props**: `data: QCTreeNodeData[]` (`{ key, label, icon?, tag?, disabled?, children? }`), `modelValue?: QCTreeKey | null`, `expandedKeys?: QCTreeKey[]`, `checkedKeys?: QCTreeKey[]`, `checkable?: boolean`, `selectable?: boolean` (`true`), `defaultExpandAll?: boolean`, `filterText?: string`, `showLine?: boolean`, `indent?: number` (`18`), `emptyText?: string`
- **Slots**: `#label="{ node }"`, `#extra="{ node }"`
- **Events**: `update:modelValue`, `update:expandedKeys`, `update:checkedKeys`, `select(key, node)`, `toggle(key, expanded, node)`, `check(keys, node, checked)`
