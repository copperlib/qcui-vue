import type { QCLocale } from '../types'

export const zhTW: QCLocale = {
  name: 'zh-TW',
  messages: {
    common: {
      confirm: '確定',
      cancel: '取消',
      close: '關閉',
      clear: '清空',
      search: '搜尋...',
      loading: '載入中...',
      noData: '暫無資料',
    },
    input: {
      clear: '清空輸入',
      showPassword: '顯示密碼',
      hidePassword: '隱藏密碼',
    },
    textarea: {
      clear: '清空文字',
    },
    inputNumber: {
      decrease: '減少數值',
      increase: '增加數值',
    },
    select: {
      placeholder: '請選擇...',
      emptyText: '無符合選項',
      searchPlaceholder: '搜尋...',
      clear: '清空選擇',
      removeItem: '移除選項',
    },
    form: {
      field: '此欄位',
      required: '{field}為必填項',
      min: '最小值為 {min}',
      max: '最大值為 {max}',
      pattern: '格式不正確',
      validator: '驗證未通過',
    },
    empty: {
      title: '暫無資料',
    },
    table: {
      emptyText: '暫無資料',
    },
    pagination: {
      ariaLabel: '分頁導覽',
      total: '共 {total} 筆',
      prev: '上一頁',
      next: '下一頁',
      pageSize: '每頁筆數',
      itemsPerPage: '{size} 筆/頁',
      jumpTo: '前往',
    },
    modal: {
      dialog: '對話框',
      close: '關閉對話框',
      confirm: '確定',
      cancel: '取消',
    },
    drawer: {
      drawer: '抽屜',
      close: '關閉抽屜',
    },
    alert: {
      close: '關閉提示',
    },
    tag: {
      remove: '移除標籤',
    },
    avatar: {
      alt: '頭像',
    },
    breadcrumb: {
      ariaLabel: '麵包屑導覽',
    },
    menu: {
      ariaLabel: '導覽選單',
    },
    tree: {
      emptyText: '無符合節點',
      expand: '展開節點',
      collapse: '收合節點',
    },
    toast: {
      dismiss: '關閉通知',
    },
  },
}
