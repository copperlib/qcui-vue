import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { QCInput, QCInputNumber, QCSlider, QCSwitch, QCTextarea } from '../src/main'

describe('Input controls', () => {
  it('supports QCInput v-model, clearable, password toggle, and count', async () => {
    const wrapper = mount(QCInput, {
      props: {
        modelValue: 'secret',
        type: 'password',
        showPassword: true,
        clearable: true,
        showCount: true,
        maxlength: 20,
      },
    })

    const input = wrapper.find('input')
    expect(input.attributes('type')).toBe('password')
    expect(wrapper.find('.qc-input__count').text()).toBe('6/20')

    await wrapper.find('button[aria-label="Show password"]').trigger('click')
    expect(input.attributes('type')).toBe('text')

    await wrapper.find('button[aria-label="Clear input"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([''])
    expect(wrapper.emitted('clear')).toHaveLength(1)
  })

  it('supports QCTextarea input, clear, and character count', async () => {
    const wrapper = mount(QCTextarea, {
      props: { modelValue: 'hello', clearable: true, showCount: true, maxlength: 50 },
    })
    expect(wrapper.find('.qc-textarea__count').text()).toBe('5/50')
    await wrapper.find('textarea').setValue('world')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['world'])

    await wrapper.find('.qc-textarea__clear').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([''])
  })

  it('clamps and steps QCInputNumber via buttons and keyboard', async () => {
    const wrapper = mount(QCInputNumber, {
      props: { modelValue: 5, min: 0, max: 6, step: 1 },
    })
    await wrapper.find('button[aria-label="Increase value"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([6])

    await wrapper.setProps({ modelValue: 6 })
    const incBtn = wrapper.find('button[aria-label="Increase value"]')
    expect((incBtn.element as HTMLButtonElement).disabled).toBe(true)

    await wrapper.find('input').trigger('keydown', { key: 'ArrowDown' })
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([5])
  })

  it('toggles QCSwitch and respects disabled/custom values', async () => {
    const wrapper = mount(QCSwitch, {
      props: { modelValue: 'no', activeValue: 'yes', inactiveValue: 'no', activeText: 'On', inactiveText: 'Off' },
    })
    expect(wrapper.text()).toContain('Off')
    await wrapper.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['yes'])

    await wrapper.setProps({ disabled: true })
    await wrapper.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toHaveLength(1)
  })

  it('adjusts QCSlider via keyboard navigation', async () => {
    const wrapper = mount(QCSlider, {
      props: { modelValue: 20, min: 0, max: 100, step: 5 },
    })
    const slider = wrapper.find('[role="slider"]')
    await slider.trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([25])

    await slider.trigger('keydown', { key: 'End' })
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([100])

    await slider.trigger('keydown', { key: 'Home' })
    expect(wrapper.emitted('update:modelValue')?.[2]).toEqual([0])
  })
})
