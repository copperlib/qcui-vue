# Feedback & Overlay Components

## `QCAlert`

- **Props**: `type` (`'info' | 'success' | 'warning' | 'danger'`), `title`, `description`, `closable`, `showIcon`, `bordered`.
- **Events**: `close`.

## `QCSpinner`

- **Props**: `size`, `label`, `loading`, `overlay`.

## `QCModal`

- **Props**: `modelValue`, `title`, `width`, `closable`, `maskClosable`, `closeOnEsc`, `centered`, `showFooter`, `confirmText`, `cancelText`, `confirmLoading`, `confirmVariant`, `teleport`.
- **Slots**: `header`, `default`, `footer`.
- **Events**: `update:modelValue`, `confirm`, `cancel`, `open`, `close`.

## `QCDrawer`

- **Props**: `modelValue`, `title`, `placement` (`'right' | 'left' | 'top' | 'bottom'`), `size`, `closable`, `maskClosable`, `closeOnEsc`, `teleport`.

## `QCTooltip`

- **Props**: `content`, `placement`, `trigger` (`'hover' | 'click' | 'focus'`), `delay`, `disabled`.

## `QCPopover`

- **Props**: `title`, `content`, `placement`, `trigger`, `width`, `modelValue`, `disabled`.

## `QCToastContainer` & `toast`

```ts
import { toast } from 'qcui-vue'

toast.success('Profile updated', { title: 'Saved', duration: 3000 })
toast.error('Operation failed')
```
