# Data Display Components

## `QCBadge`

- **Props**: `value`, `max` (`99`), `dot`, `hidden`, `variant`, `standalone`.

## `QCTag`

- **Props**: `variant`, `effect` (`'light' | 'solid' | 'outline'`), `size`, `closable`, `round`, `disabled`.
- **Events**: `close`, `click`.

## `QCAvatar`

- **Props**: `src`, `alt`, `name`, `size` (`QCSize | number`), `shape` (`'circle' | 'square'`), `color`.

## `QCProgress`

- **Props**: `percentage`, `type` (`'line' | 'circle'`), `status`, `strokeWidth`, `showText`, `striped`, `indeterminate`, `size`, `format`.

## `QCSkeleton`

- **Props**: `loading`, `rows`, `avatar`, `title`, `animated`, `variant` (`'text' | 'rect' | 'circle'`), `width`, `height`.

## `QCEmpty`

- **Props**: `title`, `description`, `size`.
- **Slots**: `icon`, `default`.

## `QCTable`

- **Props**: `columns` (`QCTableColumn[]`), `data`, `rowKey`, `striped`, `bordered`, `hoverable`, `compact`, `loading`, `selectable`, `selectedKeys`, `emptyText`.
- **Slots**: `#header-{key}`, `#cell-{key}`, `#empty`.
- **Events**: `sort-change`, `update:selectedKeys`, `row-click`.

## `QCTabs` & `QCTabPane`

- **QCTabs Props**: `modelValue`, `variant` (`'line' | 'card' | 'pills'`), `size`, `stretch`.
- **QCTabPane Props**: `name`, `label`, `disabled`, `lazy`.

## `QCCollapse` & `QCCollapseItem`

- **QCCollapse Props**: `modelValue`, `accordion`, `bordered`.
- **QCCollapseItem Props**: `name`, `title`, `disabled`.

## `QCTree`

- **Props**: `data` (`QCTreeNodeData[]`), `modelValue`, `expandedKeys`, `checkedKeys`, `checkable`, `selectable`, `defaultExpandAll`, `filterText`, `showLine`, `indent`, `emptyText`.
- **Slots**: `#label`, `#extra`.
- **Events**: `update:modelValue`, `update:expandedKeys`, `update:checkedKeys`, `select`, `toggle`, `check`.
