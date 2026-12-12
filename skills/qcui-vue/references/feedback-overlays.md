# Feedback & Overlay Components

## `QCAlert`
- **Props**: `type?: 'info' | 'success' | 'warning' | 'danger'` (`'info'`), `title?: string`, `description?: string`, `closable?: boolean`, `showIcon?: boolean` (`true`), `bordered?: boolean` (`true`)
- **Slots**: `icon`, `title`, `default`
- **Events**: `close`

## `QCSpinner`
- **Props**: `size?: QCSize | number` (`'md'`), `label?: string`, `loading?: boolean` (`true`), `overlay?: boolean` (`true`)
- **Slots**: `default` (when provided, renders a loading mask over slot content)

## `QCModal`
- **Props**: `modelValue?: boolean`, `title?: string`, `width?: string | number` (`'480px'`), `closable?: boolean` (`true`), `maskClosable?: boolean` (`true`), `closeOnEsc?: boolean` (`true`), `centered?: boolean` (`true`), `showFooter?: boolean` (`true`), `confirmText?: string`, `cancelText?: string`, `confirmLoading?: boolean`, `confirmVariant?: QCButtonVariant` (`'primary'`), `teleport?: string | false` (`'body'`)
- **Slots**: `header`, `default`, `footer`
- **Events**: `update:modelValue`, `confirm`, `cancel`, `open`, `close`

## `QCDrawer`
- **Props**: `modelValue?: boolean`, `title?: string`, `placement?: 'right' | 'left' | 'top' | 'bottom'` (`'right'`), `size?: string | number` (`'380px'`), `closable?: boolean` (`true`), `maskClosable?: boolean` (`true`), `closeOnEsc?: boolean` (`true`), `teleport?: string | false` (`'body'`)
- **Slots**: `header`, `default`, `footer`
- **Events**: `update:modelValue`, `open`, `close`

## `QCTooltip`
- **Props**: `content?: string`, `placement?: 'top' | 'bottom' | 'left' | 'right'` (`'top'`), `trigger?: 'hover' | 'click' | 'focus'` (`'hover'`), `delay?: number` (`80`), `disabled?: boolean`
- **Slots**: `default`, `content`

## `QCPopover`
- **Props**: `title?: string`, `content?: string`, `placement?: 'top' | 'bottom' | 'left' | 'right'` (`'bottom'`), `trigger?: 'click' | 'hover'` (`'click'`), `width?: string | number` (`'240px'`), `modelValue?: boolean`, `disabled?: boolean`
- **Slots**: `default`, `title`, `content`
- **Events**: `update:modelValue`, `visible-change`

## `QCToastContainer` & `toast` / `useToast`
- **QCToastContainer Props**: `position?: 'top-right' | 'top-center' | 'top-left' | 'bottom-right' | 'bottom-center' | 'bottom-left'`, `managed?: boolean`
- **Imperative API**:
  - `toast.show(options | message): number` (`options`: `{ message, title?, type?, duration?, closable?, position? }`)
  - `toast.info(msg, opts?)`, `toast.success(msg, opts?)`, `toast.warning(msg, opts?)`, `toast.danger(msg, opts?)`, `toast.error(msg, opts?)`
  - `toast.dismiss(id)` / `toast.clear()`
  - `useToast()` returns `toast`; plugin also sets `app.config.globalProperties.$toast`.
