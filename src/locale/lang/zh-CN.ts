import type { QCLocale } from '../types'

export const zhCN: QCLocale = {
  name: 'zh-CN',
  messages: {
    common: {
      confirm: '确定',
      cancel: '取消',
      close: '关闭',
      clear: '清空',
      search: '搜索...',
      loading: '加载中...',
      noData: '暂无数据',
    },
    input: {
      clear: '清空输入',
      showPassword: '显示密码',
      hidePassword: '隐藏密码',
    },
    textarea: {
      clear: '清空文本',
    },
    inputNumber: {
      decrease: '减少数值',
      increase: '增加数值',
    },
    select: {
      placeholder: '请选择...',
      emptyText: '暂无匹配选项',
      searchPlaceholder: '搜索...',
      clear: '清空选择',
      removeItem: '移除选项',
    },
    form: {
      field: '该字段',
      required: '{field}为必填项',
      min: '最小值为 {min}',
      max: '最大值为 {max}',
      pattern: '格式不正确',
      validator: '校验未通过',
    },
    empty: {
      title: '暂无数据',
    },
    table: {
      emptyText: '暂无数据',
    },
    pagination: {
      ariaLabel: '分页导航',
      total: '共 {total} 条',
      prev: '上一页',
      next: '下一页',
      pageSize: '每页条数',
      itemsPerPage: '{size} 条/页',
      jumpTo: '跳至',
    },
    modal: {
      dialog: '对话框',
      close: '关闭对话框',
      confirm: '确定',
      cancel: '取消',
    },
    drawer: {
      drawer: '抽屉',
      close: '关闭抽屉',
    },
    alert: {
      close: '关闭提示',
    },
    tag: {
      remove: '移除标签',
    },
    avatar: {
      alt: '头像',
    },
    breadcrumb: {
      ariaLabel: '面包屑导航',
    },
    menu: {
      ariaLabel: '导航菜单',
    },
    tree: {
      emptyText: '暂无匹配节点',
      expand: '展开节点',
      collapse: '收起节点',
    },
    toast: {
      dismiss: '关闭通知',
    },
  },
}
