# Navigation Components

## `QCBreadcrumb` & `QCBreadcrumbItem`

- **QCBreadcrumb Props**: `separator` (`'/'`), `items` (`QCBreadcrumbItemData[]`).
- **QCBreadcrumbItem Props**: `href`, `disabled`.

## `QCPagination`

- **Props**: `modelValue`, `total`, `pageSize` (`10`), `pageSizes`, `showSizeChanger`, `showTotal`, `showQuickJumper`, `simple`, `disabled`, `size`, `siblingCount`.
- **Events**: `update:modelValue`, `update:pageSize`, `change`.

## `QCDropdown`

- **Props**: `items` (`QCDropdownItem[]`), `trigger` (`'click' | 'hover'`), `placement`, `disabled`.
- **Slots**: `default`, `menu`.
- **Events**: `select`, `visible-change`.

## `QCSteps`

- **Props**: `active`, `items` (`QCStepItem[]`), `direction` (`'horizontal' | 'vertical'`), `clickable`, `size`.
- **Events**: `step-click`.

## `QCMenu`

- **Props**: `items` (`QCMenuItem[]`), `modelValue`, `expandedKeys`, `mode` (`'vertical' | 'horizontal'`), `collapsed`, `accordion`, `defaultExpandAll`, `indent`.
- **Events**: `update:modelValue`, `update:expandedKeys`, `select`, `toggle`.
