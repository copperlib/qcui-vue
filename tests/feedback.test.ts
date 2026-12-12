import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import {
  QCAlert,
  QCDrawer,
  QCModal,
  QCPopover,
  QCSpinner,
  QCToastContainer,
  QCTooltip,
  toast,
} from '../src/main'

describe('Feedback & Overlay components', () => {
  afterEach(() => {
    toast.clear()
    vi.useRealTimers()
  })

  it('renders QCAlert and closes on click', async () => {
    const w = mount(QCAlert, {
      props: { type: 'warning', title: 'Heads up', description: 'Check config', closable: true },
    })
    expect(w.find('[role="alert"]').exists()).toBe(true)
    await w.find('.qc-alert__close').trigger('click')
    expect(w.emitted('close')).toHaveLength(1)
    expect(w.find('[role="alert"]').exists()).toBe(false)
  })

  it('renders QCSpinner standalone and overlay mode', () => {
    const standalone = mount(QCSpinner, { props: { label: 'Wait...' } })
    expect(standalone.find('[role="status"]').text()).toContain('Wait...')

    const wrapped = mount(QCSpinner, {
      props: { loading: true },
      slots: { default: '<div class="inner">Data</div>' },
    })
    expect(wrapped.find('.qc-spinner__overlay').exists()).toBe(true)
  })

  it('renders QCModal and handles confirm & cancel', async () => {
    const w = mount(QCModal, {
      props: { modelValue: true, title: 'Confirm', teleport: false },
      slots: { default: 'Proceed?' },
    })
    expect(w.find('[role="dialog"]').exists()).toBe(true)
    const buttons = w.findAll('.qc-modal__footer button')
    await buttons[1].trigger('click')
    expect(w.emitted('confirm')).toHaveLength(1)
    await buttons[0].trigger('click')
    expect(w.emitted('cancel')).toHaveLength(1)
    expect(w.emitted('update:modelValue')?.[0]).toEqual([false])

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await w.vm.$nextTick()
    expect(w.emitted('cancel')).toHaveLength(2)
    w.unmount()
  })

  it('renders QCDrawer and closes on button click', async () => {
    const w = mount(QCDrawer, {
      props: { modelValue: true, title: 'Details', placement: 'right', teleport: false },
      slots: { default: 'Drawer body' },
    })
    expect(w.find('[role="dialog"]').exists()).toBe(true)
    await w.find('.qc-drawer__close').trigger('click')
    expect(w.emitted('update:modelValue')?.[0]).toEqual([false])
  })

  it('shows QCTooltip and QCPopover on click trigger', async () => {
    const tip = mount(QCTooltip, {
      props: { content: 'Tip info', trigger: 'click' },
      slots: { default: '<button>Info</button>' },
    })
    await tip.trigger('click')
    expect(tip.find('[role="tooltip"]').text()).toBe('Tip info')

    const pop = mount(QCPopover, {
      props: { title: 'Title', content: 'Details', trigger: 'click' },
      slots: { default: '<button>Open</button>' },
    })
    await pop.find('.qc-popover__trigger').trigger('click')
    expect(pop.find('[role="dialog"]').text()).toContain('Details')

    const controlled = mount(QCPopover, {
      props: { title: 'Controlled', content: 'Body', modelValue: false },
      slots: { default: '<button>Toggle</button>' },
    })
    expect(controlled.find('[role="dialog"]').exists()).toBe(false)
    await controlled.setProps({ modelValue: true })
    expect(controlled.find('[role="dialog"]').text()).toContain('Body')
  })

  it('displays and dismisses toasts via QCToastContainer', async () => {
    const container = mount(QCToastContainer)
    const id = toast.success('Item created', { duration: 0 })
    await container.vm.$nextTick()
    expect(container.findAll('.qc-toast')).toHaveLength(1)
    expect(container.text()).toContain('Item created')

    toast.dismiss(id)
    await container.vm.$nextTick()
    expect(container.findAll('.qc-toast')).toHaveLength(0)

    vi.useFakeTimers()
    toast.info('Auto expire', { duration: 1500 })
    await container.vm.$nextTick()
    expect(container.findAll('.qc-toast')).toHaveLength(1)
    vi.advanceTimersByTime(1500)
    await container.vm.$nextTick()
    expect(container.findAll('.qc-toast')).toHaveLength(0)
    container.unmount()
  })
})
