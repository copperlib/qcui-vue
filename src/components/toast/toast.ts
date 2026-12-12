import { createApp, reactive, type App } from 'vue'
import QCToastContainer from './QCToastContainer.vue'

export type QCToastType = 'info' | 'success' | 'warning' | 'danger'

export type QCToastPosition =
  | 'top-right'
  | 'top-center'
  | 'top-left'
  | 'bottom-right'
  | 'bottom-center'
  | 'bottom-left'

export interface QCToastOptions {
  message: string
  title?: string
  type?: QCToastType
  duration?: number
  closable?: boolean
  position?: QCToastPosition
}

export interface QCToastRecord {
  id: number
  message: string
  title?: string
  type: QCToastType
  duration: number
  closable: boolean
}

interface ToastStore {
  items: QCToastRecord[]
  position: QCToastPosition
}

export const toastState = reactive<ToastStore>({
  items: [],
  position: 'top-right',
})

let nextId = 1
const timers = new Map<number, ReturnType<typeof setTimeout>>()
let mountedCount = 0
let autoApp: App | null = null
let autoHost: HTMLElement | null = null

export function registerToastContainer(): void {
  mountedCount += 1
}

export function unregisterToastContainer(): void {
  mountedCount = Math.max(0, mountedCount - 1)
}

function ensureContainer(): void {
  if (typeof document === 'undefined' || mountedCount > 0 || autoApp) return
  autoHost = document.createElement('div')
  autoHost.setAttribute('data-qc-toast-host', 'true')
  document.body.appendChild(autoHost)
  autoApp = createApp(QCToastContainer, { managed: true })
  autoApp.mount(autoHost)
}

function dismiss(id: number): void {
  const timer = timers.get(id)
  if (timer) {
    clearTimeout(timer)
    timers.delete(id)
  }
  const idx = toastState.items.findIndex((item) => item.id === id)
  if (idx >= 0) {
    toastState.items.splice(idx, 1)
  }
}

function clear(): void {
  timers.forEach((timer) => clearTimeout(timer))
  timers.clear()
  toastState.items.splice(0, toastState.items.length)
}

function show(options: QCToastOptions | string): number {
  const opts: QCToastOptions = typeof options === 'string' ? { message: options } : options
  ensureContainer()

  if (opts.position) {
    toastState.position = opts.position
  }

  const id = nextId++
  const duration = opts.duration ?? 3000
  const record: QCToastRecord = {
    id,
    message: opts.message,
    title: opts.title,
    type: opts.type ?? 'info',
    duration,
    closable: opts.closable ?? true,
  }

  toastState.items.push(record)

  if (duration > 0) {
    const timer = setTimeout(() => dismiss(id), duration)
    timers.set(id, timer)
  }

  return id
}

function createTyped(type: QCToastType) {
  return (message: string, options: Omit<QCToastOptions, 'message' | 'type'> = {}) =>
    show({ ...options, message, type })
}

export const toast = {
  show,
  info: createTyped('info'),
  success: createTyped('success'),
  warning: createTyped('warning'),
  danger: createTyped('danger'),
  error: createTyped('danger'),
  dismiss,
  clear,
}

export function useToast() {
  return toast
}
