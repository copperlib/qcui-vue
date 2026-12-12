import type { QCLocale } from '../types'

export const enUS: QCLocale = {
  name: 'en-US',
  messages: {
    common: {
      confirm: 'Confirm',
      cancel: 'Cancel',
      close: 'Close',
      clear: 'Clear',
      search: 'Search...',
      loading: 'Loading...',
      noData: 'No Data',
    },
    input: {
      clear: 'Clear input',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
    },
    textarea: {
      clear: 'Clear textarea',
    },
    inputNumber: {
      decrease: 'Decrease value',
      increase: 'Increase value',
    },
    select: {
      placeholder: 'Select...',
      emptyText: 'No matching options',
      searchPlaceholder: 'Search...',
      clear: 'Clear selection',
      removeItem: 'Remove item',
    },
    form: {
      field: 'Field',
      required: '{field} is required',
      min: 'Minimum is {min}',
      max: 'Maximum is {max}',
      pattern: 'Invalid format',
      validator: 'Validation failed',
    },
    empty: {
      title: 'No Data',
    },
    table: {
      emptyText: 'No data available',
    },
    pagination: {
      ariaLabel: 'Pagination',
      total: 'Total {total}',
      prev: 'Previous page',
      next: 'Next page',
      pageSize: 'Page size',
      itemsPerPage: '{size} / page',
      jumpTo: 'Go to',
    },
    modal: {
      dialog: 'Dialog',
      close: 'Close modal',
      confirm: 'Confirm',
      cancel: 'Cancel',
    },
    drawer: {
      drawer: 'Drawer',
      close: 'Close drawer',
    },
    alert: {
      close: 'Close alert',
    },
    tag: {
      remove: 'Remove tag',
    },
    avatar: {
      alt: 'Avatar',
    },
    breadcrumb: {
      ariaLabel: 'Breadcrumb',
    },
    menu: {
      ariaLabel: 'Navigation menu',
    },
    tree: {
      emptyText: 'No matching nodes',
      expand: 'Expand node',
      collapse: 'Collapse node',
    },
    toast: {
      dismiss: 'Dismiss notification',
    },
  },
}
