import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, reactive, ref } from 'vue'
import { QCForm, QCFormItem, QCInput, type QCFormRules } from '../src/main'

describe('QCForm & QCFormItem', () => {
  it('validates sync and async rules, resets fields, and clears validation', async () => {
    const Comp = defineComponent({
      components: { QCForm, QCFormItem, QCInput },
      setup() {
        const formRef = ref<{
          validate: () => Promise<boolean>
          validateField: (prop: string) => Promise<boolean>
          resetFields: () => void
          clearValidate: (props?: string[]) => void
        } | null>(null)
        const model = reactive({
          email: '',
          code: '12',
        })
        const rules: QCFormRules = {
          email: [
            { required: true, message: 'Email is required', trigger: 'blur' },
            { pattern: /^[^@]+@[^@]+\.[^@]+$/, message: 'Invalid email', trigger: 'blur' },
          ],
          code: [
            {
              validator: async (val) => {
                await Promise.resolve()
                return String(val).length === 4 || 'Code must be 4 chars'
              },
            },
          ],
        }
        return { formRef, model, rules }
      },
      template: `
        <QCForm ref="formRef" :model="model" :rules="rules">
          <QCFormItem label="Email" prop="email">
            <QCInput v-model="model.email" />
          </QCFormItem>
          <QCFormItem label="Code" prop="code">
            <QCInput v-model="model.code" />
          </QCFormItem>
        </QCForm>
      `,
    })

    const wrapper = mount(Comp)
    const ok1 = await wrapper.vm.formRef!.validate()
    expect(ok1).toBe(false)
    const errors = wrapper.findAll('.qc-form-item__error')
    expect(errors.map((e) => e.text())).toEqual(['Email is required', 'Code must be 4 chars'])

    wrapper.vm.model.email = 'user@example.com'
    wrapper.vm.model.code = '1234'
    const ok2 = await wrapper.vm.formRef!.validate()
    expect(ok2).toBe(true)
    expect(wrapper.findAll('.qc-form-item__error')).toHaveLength(0)

    wrapper.vm.model.email = 'bad'
    await wrapper.vm.formRef!.validateField('email')
    expect(wrapper.find('.qc-form-item__error').text()).toBe('Invalid email')

    wrapper.vm.formRef!.clearValidate(['email'])
    await wrapper.vm.$nextTick()
    expect(wrapper.findAll('.qc-form-item__error')).toHaveLength(0)

    wrapper.vm.formRef!.resetFields()
    expect(wrapper.vm.model.email).toBe('')
    expect(wrapper.vm.model.code).toBe('12')
  })
})
