import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { QCButton, QCButtonGroup, QCCard, QCDivider, QCIcon, QCSpace } from '../src/main'

describe('Basic & Layout components', () => {
  it('renders QCButton variants, text prop, loading, and click emission', async () => {
    const wrapper = mount(QCButton, {
      props: { variant: 'danger', size: 'lg', text: 'Delete' },
    })
    expect(wrapper.classes()).toContain('qc-btn--danger')
    expect(wrapper.classes()).toContain('qc-btn--lg')
    expect(wrapper.text()).toContain('Delete')

    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)

    await wrapper.setProps({ disabled: true })
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)

    await wrapper.setProps({ disabled: false, loading: true })
    expect(wrapper.find('.qc-icon.is-spin').exists()).toBe(true)
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })

  it('propagates size from QCButtonGroup to child QCButton', () => {
    const wrapper = mount({
      components: { QCButtonGroup, QCButton },
      template: `
        <QCButtonGroup size="sm">
          <QCButton>One</QCButton>
          <QCButton>Two</QCButton>
        </QCButtonGroup>
      `,
    })
    const buttons = wrapper.findAll('button')
    expect(buttons).toHaveLength(2)
    expect(buttons[0].classes()).toContain('qc-btn--sm')
    expect(buttons[1].classes()).toContain('qc-btn--sm')
  })

  it('renders QCIcon with size, color, and spin', () => {
    const wrapper = mount(QCIcon, {
      props: { name: 'check', size: 20, color: 'rgb(255, 0, 0)', spin: true },
    })
    expect(wrapper.classes()).toContain('is-spin')
    expect(wrapper.find('svg').exists()).toBe(true)
    expect(wrapper.attributes('style')).toContain('20px')
  })

  it('renders QCCard header, extra, body, and footer slots', () => {
    const wrapper = mount(QCCard, {
      props: { title: 'Profile', subtitle: 'Account details', shadow: 'always', hoverable: true },
      slots: {
        extra: '<button>Edit</button>',
        default: '<p>Body content</p>',
        footer: '<span>Footer</span>',
      },
    })
    expect(wrapper.find('.qc-card__title').text()).toBe('Profile')
    expect(wrapper.find('.qc-card__subtitle').text()).toBe('Account details')
    expect(wrapper.find('.qc-card__extra').text()).toBe('Edit')
    expect(wrapper.find('.qc-card__body').text()).toBe('Body content')
    expect(wrapper.find('.qc-card__footer').text()).toBe('Footer')
    expect(wrapper.classes()).toContain('qc-card--shadow-always')
    expect(wrapper.classes()).toContain('is-hoverable')
  })

  it('renders QCDivider horizontal with text and vertical', () => {
    const h = mount(QCDivider, {
      props: { dashed: true, align: 'left' },
      slots: { default: 'OR' },
    })
    expect(h.classes()).toContain('qc-divider--horizontal')
    expect(h.classes()).toContain('is-dashed')
    expect(h.text()).toBe('OR')

    const v = mount(QCDivider, { props: { direction: 'vertical' } })
    expect(v.classes()).toContain('qc-divider--vertical')
  })

  it('renders QCSpace with gap and direction styles', () => {
    const wrapper = mount(QCSpace, {
      props: { direction: 'vertical', size: 16, fill: true, wrap: true },
      slots: { default: '<span>A</span><span>B</span>' },
    })
    expect(wrapper.classes()).toContain('is-fill')
    const style = (wrapper.element as HTMLElement).style
    expect(style.gap).toBe('16px')
    expect(style.flexDirection).toBe('column')
    expect(style.flexWrap).toBe('wrap')
  })
})
