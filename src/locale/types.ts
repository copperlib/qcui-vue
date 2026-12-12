export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Record<string, unknown> ? DeepPartial<T[K]> : T[K]
}

export interface QCLocaleMessages {
  common: {
    confirm: string
    cancel: string
    close: string
    clear: string
    search: string
    loading: string
    noData: string
  }
  input: {
    clear: string
    showPassword: string
    hidePassword: string
  }
  textarea: {
    clear: string
  }
  inputNumber: {
    decrease: string
    increase: string
  }
  select: {
    placeholder: string
    emptyText: string
    searchPlaceholder: string
    clear: string
    removeItem: string
  }
  form: {
    field: string
    required: string
    min: string
    max: string
    pattern: string
    validator: string
  }
  empty: {
    title: string
  }
  table: {
    emptyText: string
  }
  pagination: {
    ariaLabel: string
    total: string
    prev: string
    next: string
    pageSize: string
    itemsPerPage: string
    jumpTo: string
  }
  modal: {
    dialog: string
    close: string
    confirm: string
    cancel: string
  }
  drawer: {
    drawer: string
    close: string
  }
  alert: {
    close: string
  }
  tag: {
    remove: string
  }
  avatar: {
    alt: string
  }
  breadcrumb: {
    ariaLabel: string
  }
  menu: {
    ariaLabel: string
  }
  tree: {
    emptyText: string
    expand: string
    collapse: string
  }
  toast: {
    dismiss: string
  }
}

export interface QCLocale {
  name: string
  messages: QCLocaleMessages
}
