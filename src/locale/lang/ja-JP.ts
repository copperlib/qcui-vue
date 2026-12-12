import type { QCLocale } from '../types'

export const jaJP: QCLocale = {
  name: 'ja-JP',
  messages: {
    common: {
      confirm: '確認',
      cancel: 'キャンセル',
      close: '閉じる',
      clear: 'クリア',
      search: '検索...',
      loading: '読み込み中...',
      noData: 'データがありません',
    },
    input: {
      clear: '入力をクリア',
      showPassword: 'パスワードを表示',
      hidePassword: 'パスワードを非表示',
    },
    textarea: {
      clear: 'テキストをクリア',
    },
    inputNumber: {
      decrease: '値を減らす',
      increase: '値を増やす',
    },
    select: {
      placeholder: '選択してください...',
      emptyText: '一致する項目がありません',
      searchPlaceholder: '検索...',
      clear: '選択をクリア',
      removeItem: '項目を削除',
    },
    form: {
      field: '項目',
      required: '{field}は必須です',
      min: '最小値は {min} です',
      max: '最大値は {max} です',
      pattern: '形式が正しくありません',
      validator: '検証に失敗しました',
    },
    empty: {
      title: 'データがありません',
    },
    table: {
      emptyText: 'データがありません',
    },
    pagination: {
      ariaLabel: 'ページネーション',
      total: '合計 {total} 件',
      prev: '前のページ',
      next: '次のページ',
      pageSize: '表示件数',
      itemsPerPage: '{size} 件/ページ',
      jumpTo: '移動',
    },
    modal: {
      dialog: 'ダイアログ',
      close: 'モーダルを閉じる',
      confirm: '確認',
      cancel: 'キャンセル',
    },
    drawer: {
      drawer: 'ドロワー',
      close: 'ドロワーを閉じる',
    },
    alert: {
      close: '通知を閉じる',
    },
    tag: {
      remove: 'タグを削除',
    },
    avatar: {
      alt: 'アバター',
    },
    breadcrumb: {
      ariaLabel: 'パンくずリスト',
    },
    menu: {
      ariaLabel: 'ナビゲーションメニュー',
    },
    tree: {
      emptyText: '一致するノードがありません',
      expand: 'ノードを展開',
      collapse: 'ノードを折りたたむ',
    },
    toast: {
      dismiss: '通知を閉じる',
    },
  },
}
