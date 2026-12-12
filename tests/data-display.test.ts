import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import {
  QCAvatar,
  QCBadge,
  QCCollapse,
  QCCollapseItem,
  QCEmpty,
  QCProgress,
  QCSkeleton,
  QCTabPane,
  QCTable,
  QCTabs,
  QCTag,
  type QCTableColumn,
} from '../src/main'

describe('Data Display components', () => {
  it('renders QCBadge max overflow and dot mode', () => {
    const w = mount(QCBadge, {
      props: { value: 120, max: 99 },
      slots: { default: '<button>Msg</button>' },
    })
    expect(w.find('.qc-badge__sup').text()).toBe('99+')

    const dot = mount(QCBadge, { props: { dot: true, standalone: true } })
    expect(dot.find('.qc-badge__sup.is-dot').exists()).toBe(true)
  })

  it('renders QCTag and emits close', async () => {
    const w = mount(QCTag, {
      props: { variant: 'success', closable: true },
      slots: { default: 'Active' },
    })
    expect(w.text()).toContain('Active')
    await w.find('.qc-tag__close').trigger('click')
    expect(w.emitted('close')).toHaveLength(1)
  })

  it('computes QCAvatar initials and handles image fallback', async () => {
    const w = mount(QCAvatar, { props: { name: 'Ada Lovelace', src: 'https://bad.invalid/img.png' } })
    await w.find('img').trigger('error')
    expect(w.find('.qc-avatar__initials').text()).toBe('AL')
  })

  it('renders QCProgress line and circle variants', () => {
    const line = mount(QCProgress, { props: { percentage: 75 } })
    expect(line.find('.qc-progress__text').text()).toBe('75%')

    const circle = mount(QCProgress, { props: { percentage: 40, type: 'circle' } })
    expect(circle.find('svg').exists()).toBe(true)
    expect(circle.find('.qc-progress__circle-text').text()).toBe('40%')
  })

  it('toggles QCSkeleton loading and QCEmpty content', async () => {
    const w = mount(QCSkeleton, {
      props: { loading: true, rows: 2 },
      slots: { default: '<div class="loaded">Ready</div>' },
    })
    expect(w.find('.qc-skeleton').exists()).toBe(true)
    expect(w.find('.loaded').exists()).toBe(false)

    await w.setProps({ loading: false })
    expect(w.find('.loaded').exists()).toBe(true)

    const empty = mount(QCEmpty, { props: { title: 'Nothing here', description: 'Try again' } })
    expect(empty.text()).toContain('Nothing here')
    expect(empty.text()).toContain('Try again')
  })

  it('sorts and selects rows in QCTable', async () => {
    const columns: QCTableColumn[] = [
      { key: 'name', title: 'Name', sortable: true },
      { key: 'score', title: 'Score', sortable: true },
    ]
    const data = [
      { id: 1, name: 'Bob', score: 20 },
      { id: 2, name: 'Alice', score: 30 },
    ]
    const w = mount(QCTable, {
      props: { columns, data, selectable: true, selectedKeys: [] },
    })

    await w.findAll('th.is-sortable')[0].trigger('click')
    expect(w.emitted('sort-change')?.[0]).toEqual([{ key: 'name', order: 'asc' }])
    const firstRowCells = w.findAll('tbody tr')[0].findAll('td')
    expect(firstRowCells[1].text()).toBe('Alice')

    const headerCheck = w.find('thead input[type="checkbox"]')
    await headerCheck.setValue(true)
    expect(w.emitted('update:selectedKeys')?.[0]).toEqual([[2, 1]])
  })

  it('switches QCTabs panes and QCCollapse items', async () => {
    const tabs = mount({
      components: { QCTabs, QCTabPane },
      data: () => ({ active: 'a' }),
      template: `
        <QCTabs v-model="active">
          <QCTabPane name="a" label="Tab A">Content A</QCTabPane>
          <QCTabPane name="b" label="Tab B" lazy>Content B</QCTabPane>
        </QCTabs>
      `,
    })
    await tabs.vm.$nextTick()
    const tabBtns = tabs.findAll('[role="tab"]')
    expect(tabBtns).toHaveLength(2)
    await tabBtns[0].trigger('keydown', { key: 'ArrowRight' })
    expect(tabs.vm.active).toBe('b')
    expect(tabs.text()).toContain('Content B')
    await tabBtns[1].trigger('click')
    expect(tabs.vm.active).toBe('b')

    const collapse = mount({
      components: { QCCollapse, QCCollapseItem },
      data: () => ({ active: '1' }),
      template: `
        <QCCollapse v-model="active" accordion>
          <QCCollapseItem name="1" title="One">Body 1</QCCollapseItem>
          <QCCollapseItem name="2" title="Two">Body 2</QCCollapseItem>
        </QCCollapse>
      `,
    })
    await collapse.findAll('.qc-collapse-item__header')[1].trigger('click')
    expect(collapse.vm.active).toBe('2')
  })
})
