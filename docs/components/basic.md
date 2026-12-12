# Basic & Layout Components

## `QCIcon`

Built-in 24x24 SVG stroke icons or custom SVG via default slot.

- **Props**: `name` (`QCIconName`), `size` (`number | string`, default `16`), `color` (`string`), `spin` (`boolean`).

## `QCButton`

Compact action button.

- **Props**: `variant` (`'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'link'`), `size` (`'sm' | 'md' | 'lg'`), `disabled`, `loading`, `block`, `round`, `circle`, `type`, `text`.
- **Slots**: `default`, `prefix`, `suffix`.
- **Events**: `click`.

## `QCButtonGroup`

Groups adjacent `QCButton` components.

- **Props**: `size` (`'sm' | 'md' | 'lg'`), `vertical` (`boolean`), `attached` (`boolean`, default `true`).

## `QCCard`

Surface container with optional header, extra actions, and footer.

- **Props**: `title`, `subtitle`, `shadow` (`'never' | 'hover' | 'always'`), `bordered` (`boolean`, default `true`), `padding` (`'none' | 'sm' | 'md' | 'lg'`), `hoverable`.
- **Slots**: `header`, `extra`, `default`, `footer`.

## `QCDivider`

Horizontal or vertical separator.

- **Props**: `direction` (`'horizontal' | 'vertical'`), `dashed` (`boolean`), `align` (`'left' | 'center' | 'right'`).

## `QCSpace`

Flex spacing container.

- **Props**: `direction`, `size` (`'xs' | 'sm' | 'md' | 'lg' | number`), `wrap`, `align`, `justify`, `fill`.
