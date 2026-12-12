# Navigation Components

## `QCBreadcrumb` & `QCBreadcrumbItem`
- **QCBreadcrumb Props**: `separator?: string` (`'/'`), `items?: QCBreadcrumbItemData[]` (`{ label: string; href?: string; disabled?: boolean }[]`)
- **QCBreadcrumbItem Props**: `href?: string`, `disabled?: boolean`

## `QCPagination`
- **Props**: `modelValue?: number` (`1`), `total: number`, `pageSize?: number` (`10`), `pageSizes?: number[]` (`[10, 20, 50, 100]`), `showSizeChanger?: boolean`, `showTotal?: boolean`, `showQuickJumper?: boolean`, `simple?: boolean`, `disabled?: boolean`, `size?: QCSize` (`'md'`), `siblingCount?: number` (`1`)
- **Events**: `update:modelValue(page)`, `update:pageSize(size)`, `change(page, pageSize)`

## `QCDropdown`
- **Props**: `items?: QCDropdownItem[]` (`{ key: string | number; label: string; disabled?: boolean; divided?: boolean; danger?: boolean }[]`), `trigger?: 'click' | 'hover'` (`'click'`), `placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'` (`'bottom-start'`), `disabled?: boolean`
- **Slots**: `default` (trigger), `menu`
- **Events**: `select(key, item)`, `visible-change(visible)`

## `QCSteps`
- **Props**: `active?: number` (`0`), `items: QCStepItem[]` (`{ title: string; description?: string; status?: 'wait' | 'process' | 'finish' | 'error'; disabled?: boolean }[]`), `direction?: 'horizontal' | 'vertical'` (`'horizontal'`), `clickable?: boolean`, `size?: QCSize` (`'md'`)
- **Events**: `step-click(index, item)`

## `QCMenu`
- **Props**: `items: QCMenuItem[]` (`{ key, label, icon?, badge?, disabled?, group?, children? }[]`), `modelValue?: QCMenuKey`, `expandedKeys?: QCMenuKey[]`, `mode?: 'vertical' | 'horizontal'` (`'vertical'`), `collapsed?: boolean`, `accordion?: boolean`, `defaultExpandAll?: boolean`, `indent?: number` (`16`)
- **Events**: `update:modelValue(key)`, `update:expandedKeys(keys)`, `select(key, item)`, `toggle(key, expanded)`
