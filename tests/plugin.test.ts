import { describe, expect, it } from 'vitest'
import { createApp, defineComponent } from 'vue'
import { components } from '../src/components'
import qcui, { QCButton, QCInput, toast, useTheme, useToast } from '../src/main'

describe('qcui plugin & exports', () => {
  it('registers all QC components and $toast global property', () => {
    const Root = defineComponent({ template: '<div />' })
    const app = createApp(Root)
    app.use(qcui)

    for (const name of Object.keys(components)) {
      expect(app.component(name)).toBeTruthy()
    }
    expect(app.config.globalProperties.$toast).toBe(toast)
  })

  it('exports named components and helpers', () => {
    expect(QCButton).toBeTruthy()
    expect(QCInput).toBeTruthy()
    expect(useToast()).toBe(toast)

    const { theme, setTheme, toggleTheme } = useTheme('light')
    expect(theme.value).toBe('light')
    toggleTheme()
    expect(theme.value).toBe('dark')
    setTheme('light')
    expect(theme.value).toBe('light')
  })
})
