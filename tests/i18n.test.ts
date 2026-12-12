import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createApp, defineComponent, reactive, ref } from 'vue'
import qcui, {
  QCConfigProvider,
  QCEmpty,
  QCForm,
  QCFormItem,
  QCInput,
  QCModal,
  QCPagination,
  QCSelect,
  QCTable,
  QCTree,
  createLocale,
  enUS,
  frFR,
  jaJP,
  setLocale,
  zhCN,
  type QCFormRules,
} from '../src/main'

describe('i18n & QCConfigProvider', () => {
  afterEach(() => {
    setLocale('en-US')
  })

  it('defaults to en-US and switches reactively via setLocale', async () => {
    const pagination = mount(QCPagination, {
      props: { total: 42, showTotal: true, showSizeChanger: true, showQuickJumper: true },
    })
    expect(pagination.find('.qc-pagination__total').text()).toBe('Total 42')
    expect(pagination.find('.qc-pagination__jumper').text()).toContain('Go to')
    expect(pagination.find('option').text()).toBe('10 / page')

    setLocale('zh-CN')
    await pagination.vm.$nextTick()
    expect(pagination.find('.qc-pagination__total').text()).toBe('共 42 条')
    expect(pagination.find('.qc-pagination__jumper').text()).toContain('跳至')
    expect(pagination.find('option').text()).toBe('10 条/页')

    setLocale(jaJP)
    await pagination.vm.$nextTick()
    expect(pagination.find('.qc-pagination__total').text()).toBe('合計 42 件')
    expect(pagination.find('.qc-pagination__jumper').text()).toContain('移動')
  })

  it('translates QCModal, QCEmpty, QCSelect, QCTable, and QCTree', async () => {
    setLocale(zhCN)

    const modal = mount(QCModal, { props: { modelValue: true, teleport: false } })
    const modalBtns = modal.findAll('.qc-modal__footer button')
    expect(modalBtns[0].text()).toBe('取消')
    expect(modalBtns[1].text()).toBe('确定')

    const empty = mount(QCEmpty)
    expect(empty.find('.qc-empty__title').text()).toBe('暂无数据')

    const select = mount(QCSelect, { props: { options: [], searchable: true } })
    expect(select.find('.qc-select__placeholder').text()).toBe('请选择...')
    await select.find('.qc-select__trigger').trigger('click')
    expect(select.find('.qc-select__empty').text()).toBe('暂无匹配选项')
    expect(select.find('.qc-select__search-input').attributes('placeholder')).toBe('搜索...')

    const table = mount(QCTable, { props: { columns: [{ key: 'a', title: 'A' }], data: [] } })
    expect(table.find('.qc-empty__title').text()).toBe('暂无数据')

    const tree = mount(QCTree, { props: { data: [] } })
    expect(tree.find('.qc-tree__empty').text()).toBe('暂无匹配节点')
  })

  it('translates QCFormItem validation messages in active locale', async () => {
    setLocale('zh-CN')
    const Comp = defineComponent({
      components: { QCForm, QCFormItem, QCInput },
      setup() {
        const formRef = ref<{ validate: () => Promise<boolean> } | null>(null)
        const model = reactive({ username: '' })
        const rules: QCFormRules = { username: [{ required: true }] }
        return { formRef, model, rules }
      },
      template: `
        <QCForm ref="formRef" :model="model" :rules="rules">
          <QCFormItem label="用户名" prop="username">
            <QCInput v-model="model.username" />
          </QCFormItem>
        </QCForm>
      `,
    })
    const wrapper = mount(Comp)
    const ok = await wrapper.vm.formRef!.validate()
    expect(ok).toBe(false)
    expect(wrapper.find('.qc-form-item__error').text()).toBe('用户名为必填项')
  })

  it('supports app.use(qcui, { locale }) plugin option', () => {
    const app = createApp({ template: '<div />' })
    app.use(qcui, { locale: zhCN })
    const empty = mount(QCEmpty)
    expect(empty.find('.qc-empty__title').text()).toBe('暂无数据')
  })

  it('scopes locale and theme inside QCConfigProvider without changing global locale', async () => {
    const wrapper = mount({
      components: { QCConfigProvider, QCPagination, QCEmpty },
      template: `
        <div>
          <QCEmpty class="global-empty" />
          <QCConfigProvider :locale="frFR" theme="dark" class="scoped-provider">
            <QCPagination :total="25" show-total show-quick-jumper />
            <QCEmpty class="scoped-empty" />
          </QCConfigProvider>
        </div>
      `,
      setup() {
        return { frFR }
      },
    })

    expect(wrapper.find('.global-empty .qc-empty__title').text()).toBe(enUS.messages.empty.title)
    expect(wrapper.find('.scoped-empty .qc-empty__title').text()).toBe('Aucune donnée')
    expect(wrapper.find('.scoped-provider .qc-pagination__jumper').text()).toContain('Aller à')
    expect(wrapper.find('.scoped-provider').classes()).toContain('qc-dark')
  })

  it('supports createLocale partial overrides and explicit prop precedence', () => {
    const custom = createLocale('en-CUSTOM', {
      modal: { confirm: 'Proceed' },
    })
    setLocale(custom)

    const modal = mount(QCModal, { props: { modelValue: true, teleport: false } })
    expect(modal.findAll('.qc-modal__footer button')[1].text()).toBe('Proceed')
    // Unspecified keys fall back to en-US
    expect(modal.findAll('.qc-modal__footer button')[0].text()).toBe('Cancel')

    const overridden = mount(QCEmpty, { props: { title: 'Custom Empty' } })
    expect(overridden.find('.qc-empty__title').text()).toBe('Custom Empty')
  })
})
