import type { QCLocale } from '../types'

export const koKR: QCLocale = {
  name: 'ko-KR',
  messages: {
    common: {
      confirm: '확인',
      cancel: '취소',
      close: '닫기',
      clear: '지우기',
      search: '검색...',
      loading: '불러오는 중...',
      noData: '데이터 없음',
    },
    input: {
      clear: '입력 지우기',
      showPassword: '비밀번호 표시',
      hidePassword: '비밀번호 숨기기',
    },
    textarea: {
      clear: '텍스트 지우기',
    },
    inputNumber: {
      decrease: '값 감소',
      increase: '값 증가',
    },
    select: {
      placeholder: '선택...',
      emptyText: '일치하는 옵션이 없습니다',
      searchPlaceholder: '검색...',
      clear: '선택 지우기',
      removeItem: '항목 제거',
    },
    form: {
      field: '필드',
      required: '{field}은(는) 필수입니다',
      min: '최소값은 {min}입니다',
      max: '최대값은 {max}입니다',
      pattern: '형식이 올바르지 않습니다',
      validator: '유효성 검사 실패',
    },
    empty: {
      title: '데이터 없음',
    },
    table: {
      emptyText: '데이터가 없습니다',
    },
    pagination: {
      ariaLabel: '페이지네이션',
      total: '총 {total}개',
      prev: '이전 페이지',
      next: '다음 페이지',
      pageSize: '페이지 크기',
      itemsPerPage: '{size} / 페이지',
      jumpTo: '이동',
    },
    modal: {
      dialog: '대화상자',
      close: '모달 닫기',
      confirm: '확인',
      cancel: '취소',
    },
    drawer: {
      drawer: '드로어',
      close: '드로어 닫기',
    },
    alert: {
      close: '알림 닫기',
    },
    tag: {
      remove: '태그 제거',
    },
    avatar: {
      alt: '아바타',
    },
    breadcrumb: {
      ariaLabel: '이동 경로',
    },
    menu: {
      ariaLabel: '탐색 메뉴',
    },
    tree: {
      emptyText: '일치하는 노드가 없습니다',
      expand: '노드 펼치기',
      collapse: '노드 접기',
    },
    toast: {
      dismiss: '알림 닫기',
    },
  },
}
