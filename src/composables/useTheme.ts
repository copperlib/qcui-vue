import { ref, type Ref } from 'vue'
import type { QCTheme } from '../utils/types'

const currentTheme: Ref<QCTheme> = ref('light')

function applyTheme(theme: QCTheme): void {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-qc-theme', theme)
  }
}

/** Manage QCUI light/dark theme via `data-qc-theme` on documentElement. */
export function useTheme(initial?: QCTheme) {
  if (initial) {
    currentTheme.value = initial
    applyTheme(initial)
  } else if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-qc-theme')
    if (attr === 'dark' || attr === 'light') {
      currentTheme.value = attr
    }
  }

  const setTheme = (theme: QCTheme) => {
    currentTheme.value = theme
    applyTheme(theme)
  }

  const toggleTheme = () => {
    setTheme(currentTheme.value === 'light' ? 'dark' : 'light')
  }

  return {
    theme: currentTheme,
    setTheme,
    toggleTheme,
  }
}
