# Basic & Layout Components

## `QCIcon`
- **Props**: `name?: QCIconName | string`, `size?: number | string` (`16`), `color?: string`, `spin?: boolean` (`false`)
- **Slots**: `default` (custom inline `<svg>`)
- **Built-in `QCIconName` values**:
  `check`, `close`, `plus`, `minus`, `search`, `chevron-down`, `chevron-up`, `chevron-left`, `chevron-right`, `chevrons-left`, `chevrons-right`, `info`, `success`, `warning`, `error`, `eye`, `eye-off`, `copy`, `trash`, `edit`, `calendar`, `clock`, `upload`, `download`, `menu`, `user`, `settings`, `star`, `heart`, `sun`, `moon`, `loader`, `inbox`, `arrow-up`, `arrow-down`, `more-horizontal`, `folder`, `folder-open`, `file`, `home`, `layers`, `server`, `activity`, `shield`, `bell`, `panel-left`.

## `QCButton`
- **Props**: `variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'link'` (`'primary'`), `size?: 'sm' | 'md' | 'lg'` (`'md'`), `disabled?: boolean`, `loading?: boolean`, `block?: boolean`, `round?: boolean`, `circle?: boolean`, `type?: 'button' | 'submit' | 'reset'` (`'button'`), `text?: string`
- **Slots**: `default`, `prefix`, `suffix`
- **Events**: `click(event: MouseEvent)`

## `QCButtonGroup`
- **Props**: `size?: 'sm' | 'md' | 'lg'`, `vertical?: boolean` (`false`), `attached?: boolean` (`true`)
- **Slots**: `default`

## `QCCard`
- **Props**: `title?: string`, `subtitle?: string`, `shadow?: 'never' | 'hover' | 'always'` (`'never'`), `bordered?: boolean` (`true`), `padding?: 'none' | 'sm' | 'md' | 'lg'` (`'md'`), `hoverable?: boolean` (`false`)
- **Slots**: `header`, `extra`, `default`, `footer`

## `QCDivider`
- **Props**: `direction?: 'horizontal' | 'vertical'` (`'horizontal'`), `dashed?: boolean` (`false`), `align?: 'left' | 'center' | 'right'` (`'center'`)
- **Slots**: `default`

## `QCSpace`
- **Props**: `direction?: 'horizontal' | 'vertical'` (`'horizontal'`), `size?: 'xs' | 'sm' | 'md' | 'lg' | number` (`'md'`), `wrap?: boolean` (`false`), `align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline'` (`'center'`), `justify?: 'start' | 'center' | 'end' | 'between' | 'around'` (`'start'`), `fill?: boolean` (`false`)
- **Slots**: `default`
