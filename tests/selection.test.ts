import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, ref } from 'vue'
import {
  QCCheckbox,
  QCCheckboxGroup,
  QCRadio,
  QCRadioGroup,
  QCSelect,
  type QCSelectOption,
} from '../src/main'

describe('Selection controls', () => {
  it('updates QCCheckboxGroup array value and enforces max', async () => {
    const Comp = defineComponent({
      components: { QCCheckboxGroup, QCCheckbox },
      setup() {
        const val = ref(['a'])
        return { val }
      },
      template: `
        <QCCheckboxGroup v-model="val" :max="2">
          <QCCheckbox value="a" label="A" />
          <QCCheckbox value="b" label="B" />
          <QCCheckbox value="c" label="C" />
        </QCCheckboxGroup>
      `,
    })
    const wrapper = mount(Comp)
    const inputs = wrapper.findAll('input[type="checkbox"]')
    await inputs[1].setValue(true)
    expect(wrapper.vm.val).toEqual(['a', 'b'])

    expect((inputs[2].element as HTMLInputElement).disabled).toBe(true)
  })

  it('updates QCRadioGroup single value', async () => {
    const Comp = defineComponent({
      components: { QCRadioGroup, QCRadio },
      setup() {
        const plan = ref('free')
        return { plan }
      },
      template: `
        <QCRadioGroup v-model="plan" variant="button">
          <QCRadio value="free" label="Free" />
          <QCRadio value="pro" label="Pro" />
        </QCRadioGroup>
      `,
    })
    const wrapper = mount(Comp)
    const radios = wrapper.findAll('input[type="radio"]')
    await radios[1].setValue(true)
    expect(wrapper.vm.plan).toBe('pro')
  })

  it('filters, selects, and clears options in QCSelect (single & multiple)', async () => {
    const options: QCSelectOption[] = [
      { label: 'Apple', value: 'apple' },
      { label: 'Banana', value: 'banana' },
      { label: 'Cherry', value: 'cherry', disabled: true },
    ]

    const single = mount(QCSelect, {
      props: { modelValue: null, options, searchable: true, clearable: true },
    })
    await single.find('.qc-select__trigger').trigger('click')
    expect(single.findAll('.qc-select__option')).toHaveLength(3)

    await single.find('.qc-select__search-input').setValue('ban')
    const filtered = single.findAll('.qc-select__option')
    expect(filtered).toHaveLength(1)
    await filtered[0].trigger('click')
    expect(single.emitted('update:modelValue')?.[0]).toEqual(['banana'])

    const multi = mount(QCSelect, {
      props: { modelValue: ['apple'], options, multiple: true, clearable: true },
    })
    expect(multi.findAll('.qc-select__tag')).toHaveLength(1)
    await multi.find('.qc-select__trigger').trigger('click')
    await multi.findAll('.qc-select__option')[1].trigger('click')
    expect(multi.emitted('update:modelValue')?.[0]).toEqual([['apple', 'banana']])

    await multi.find('.qc-select__clear').trigger('click')
    expect(multi.emitted('update:modelValue')?.[1]).toEqual([[]])

    const kb = mount(QCSelect, { props: { modelValue: null, options } })
    await kb.find('.qc-select').trigger('keydown', { key: 'ArrowDown' })
    await kb.find('.qc-select').trigger('keydown', { key: 'ArrowDown' })
    await kb.find('.qc-select').trigger('keydown', { key: 'Enter' })
    expect(kb.emitted('update:modelValue')?.[0]).toEqual(['banana'])
  })
})
