import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import {
  QCBreadcrumb,
  QCBreadcrumbItem,
  QCDropdown,
  QCMenu,
  QCPagination,
  QCSteps,
  QCTree,
  type QCDropdownItem,
  type QCMenuItem,
  type QCStepItem,
  type QCTreeNodeData,
} from '../src/main'

describe('Navigation components', () => {
  it('renders QCBreadcrumb via items and slots', () => {
    const w = mount(QCBreadcrumb, {
      props: {
        separator: '>',
        items: [{ label: 'Home', href: '/' }, { label: 'Docs' }],
      },
    })
    expect(w.findAll('.qc-breadcrumb-item')).toHaveLength(2)
    expect(w.text()).toContain('>')

    const slotted = mount({
      components: { QCBreadcrumb, QCBreadcrumbItem },
      template: `
        <QCBreadcrumb>
          <QCBreadcrumbItem href="/">Root</QCBreadcrumbItem>
          <QCBreadcrumbItem>Page</QCBreadcrumbItem>
        </QCBreadcrumb>
      `,
    })
    expect(slotted.findAll('.qc-breadcrumb-item')).toHaveLength(2)
  })

  it('paginates pages and updates page size in QCPagination', async () => {
    const w = mount(QCPagination, {
      props: { modelValue: 1, total: 100, pageSize: 10, showSizeChanger: true, showTotal: true },
    })
    expect(w.find('.qc-pagination__total').text()).toBe('Total 100')

    await w.find('button[aria-label="Next page"]').trigger('click')
    expect(w.emitted('update:modelValue')?.[0]).toEqual([2])

    await w.find('select').setValue('20')
    expect(w.emitted('update:pageSize')?.[0]).toEqual([20])
  })

  it('opens QCDropdown and emits select on item click', async () => {
    const items: QCDropdownItem[] = [
      { key: 'edit', label: 'Edit' },
      { key: 'delete', label: 'Delete', danger: true },
    ]
    const w = mount(QCDropdown, {
      props: { items },
      slots: { default: '<button>Menu</button>' },
    })
    await w.find('.qc-dropdown__trigger').trigger('click')
    const menuItems = w.findAll('[role="menuitem"]')
    expect(menuItems).toHaveLength(2)
    await menuItems[0].trigger('click')
    expect(w.emitted('select')?.[0]).toEqual(['edit', items[0]])
    expect(w.find('[role="menu"]').exists()).toBe(false)
  })

  it('renders QCSteps and emits step-click when clickable', async () => {
    const items: QCStepItem[] = [
      { title: 'Step 1' },
      { title: 'Step 2' },
      { title: 'Step 3', disabled: true },
    ]
    const w = mount(QCSteps, { props: { active: 1, items, clickable: true } })
    const steps = w.findAll('.qc-step')
    expect(steps[0].classes()).toContain('qc-step--finish')
    expect(steps[1].classes()).toContain('qc-step--process')

    await steps[0].trigger('click')
    expect(w.emitted('step-click')?.[0]?.[0]).toBe(0)

    await steps[2].trigger('click')
    expect(w.emitted('step-click')).toHaveLength(1)
  })

  it('expands submenus, selects items, and collapses in QCMenu', async () => {
    const items: QCMenuItem[] = [
      { key: 'home', label: 'Home', icon: 'home' },
      {
        key: 'deploy',
        label: 'Deployments',
        icon: 'layers',
        children: [
          { key: 'prod', label: 'Production' },
          { key: 'stage', label: 'Staging', disabled: true },
        ],
      },
      {
        key: 'ops',
        label: 'Operations',
        children: [{ key: 'logs', label: 'Logs' }],
      },
    ]

    const w = mount(QCMenu, {
      props: { items, modelValue: 'home', accordion: true },
    })

    // Initially submenus are collapsed
    expect(w.findAll('[role="menuitem"]')).toHaveLength(3)

    // Click Deployments submenu to expand
    await w.findAll('[role="menuitem"]')[1].trigger('click')
    expect(w.emitted('toggle')?.[0]).toEqual(['deploy', true])
    expect(w.findAll('[role="menuitem"]')).toHaveLength(5)

    // Select Production child
    await w.findAll('[role="menuitem"]')[2].trigger('click')
    expect(w.emitted('update:modelValue')?.[0]).toEqual(['prod'])

    // Accordion: clicking Operations collapses Deployments
    const opsBtn = w.findAll('[role="menuitem"]').find((b) => b.text().includes('Operations'))!
    await opsBtn.trigger('click')
    expect(w.text()).not.toContain('Production')
    expect(w.text()).toContain('Logs')

    // Collapsed mode hides labels
    await w.setProps({ collapsed: true })
    expect(w.classes()).toContain('is-collapsed')
    expect(w.find('.qc-menu__label').exists()).toBe(false)
  })

  it('expands, selects, filters, and cascades checkboxes in QCTree', async () => {
    const data: QCTreeNodeData[] = [
      {
        key: 'us',
        label: 'us-east-1',
        children: [
          { key: 'api', label: 'api-gateway' },
          { key: 'auth', label: 'auth-service' },
        ],
      },
      {
        key: 'eu',
        label: 'eu-central-1',
        children: [{ key: 'billing', label: 'billing-worker' }],
      },
    ]

    const w = mount(QCTree, {
      props: { data, checkable: true, showLine: true, defaultExpandAll: true },
    })

    // Select leaf node
    const apiRow = w.findAll('.qc-tree__row').find((r) => r.text().includes('api-gateway'))!
    await apiRow.trigger('click')
    expect(w.emitted('update:modelValue')?.[0]).toEqual(['api'])

    // Check single child -> parent becomes indeterminate
    const checkboxes = w.findAll('input[type="checkbox"]')
    await checkboxes[1].setValue(true)
    const checkedEmitted = w.emitted('update:checkedKeys')?.[0]?.[0] as string[]
    expect(checkedEmitted).toEqual(['api'])
    expect((checkboxes[0].element as HTMLInputElement).indeterminate).toBe(true)

    // Check parent -> cascades to all children
    await checkboxes[0].setValue(true)
    const cascaded = w.emitted('update:checkedKeys')?.[1]?.[0] as string[]
    expect(cascaded).toContain('us')
    expect(cascaded).toContain('api')
    expect(cascaded).toContain('auth')

    // Filter text keeps matching branch and hides non-matching
    await w.setProps({ filterText: 'billing' })
    expect(w.text()).toContain('billing-worker')
    expect(w.text()).toContain('eu-central-1')
    expect(w.text()).not.toContain('api-gateway')
  })
})
