# Theming & Internationalization (i18n)

## Dark Mode & CSS Tokens (`useTheme`)
```ts
import { useTheme } from 'qcui-vue'

const { theme, setTheme, toggleTheme } = useTheme('light')
toggleTheme() // sets <html data-qc-theme="dark">
```
- Override design tokens in CSS on `:root` or `.qc-dark`:
  `--qc-primary`, `--qc-primary-hover`, `--qc-success`, `--qc-warning`, `--qc-danger`, `--qc-info`, `--qc-bg`, `--qc-bg-subtle`, `--qc-bg-muted`, `--qc-bg-elevated`, `--qc-border`, `--qc-text`, `--qc-text-secondary`, `--qc-text-muted`, `--qc-radius-sm/md/lg`, `--qc-height-sm/md/lg`.

## `QCConfigProvider` (Scoped Locale & Theme)
- **Props**: `locale?: QCLocale | string`, `theme?: 'light' | 'dark'`, `tag?: string` (`'div'`)
```vue
<QCConfigProvider :locale="zhCN" theme="dark">
  <AppContent />
</QCConfigProvider>
```

## Built-in Locales (8)
`enUS` (`en-US`), `zhCN` (`zh-CN`), `zhTW` (`zh-TW`), `jaJP` (`ja-JP`), `koKR` (`ko-KR`), `esES` (`es-ES`), `frFR` (`fr-FR`), `deDE` (`de-DE`).

## Global & Custom Locale Helpers
```ts
import { qcui, setLocale, createLocale, registerLocale, useLocale, zhCN } from 'qcui-vue'

// 1. Plugin initialization
app.use(qcui, { locale: zhCN })

// 2. Runtime global switch
setLocale('ja-JP')

// 3. Partial override (omitted keys fall back to en-US)
const custom = createLocale('en-GB', { modal: { confirm: 'OK' } })
registerLocale(custom)
setLocale(custom)

// 4. Inside components
const { locale, localeName, t } = useLocale()
const label = t('pagination.total', { total: 42 })
```
