# qcui-vue

Quick & Compact UI component library for Vue 3, written in TypeScript with CSS custom property theming and built-in dark mode.

## Preview

Interactive **44-component Release & Operations Dashboard** and **Component Gallery** with live theme & 8-language i18n switching included in the repo (`npm run dev`):

### Dashboard Demo (Light Mode)

![QCUI Vue Dashboard — Light Mode](./docs/assets/dashboard-light.png)

### Dashboard Demo (Dark Mode)

![QCUI Vue Dashboard — Dark Mode](./docs/assets/dashboard-dark.png)

### Dashboard Demo (i18n — 简体中文)

![QCUI Vue Dashboard — Simplified Chinese (i18n)](./docs/assets/dashboard-zh-cn.png)

### Component Gallery (Forms & Inputs)

![QCUI Vue Component Gallery](./docs/assets/components-gallery.png)

## Installation

Requires Node.js `^22.22.2 || ^24.15.0 || >=26.0.0` (verified on Node.js 26 LTS) and Vue `^3.3.0`.

```bash
npm install qcui-vue
```

## Quick Start

### Global Plugin Registration

```ts
import { createApp } from 'vue'
import { qcui } from 'qcui-vue'
import 'qcui-vue/style.css'
import App from './App.vue'

const app = createApp(App)
app.use(qcui)
app.mount('#app')
```

### Tree-Shakable Component Imports

```vue
<script setup lang="ts">
import { QCButton, QCInput, toast } from 'qcui-vue'
import 'qcui-vue/style.css'
</script>

<template>
  <QCInput placeholder="Your name" clearable />
  <QCButton @click="toast.success('Saved!')">Save</QCButton>
</template>
```

## Internationalization (i18n)

`qcui-vue` ships with 8 built-in locale packs (`enUS`, `zhCN`, `zhTW`, `jaJP`, `koKR`, `esES`, `frFR`, `deDE`), runtime switching (`setLocale`), scoped `<QCConfigProvider>`, and custom partial overrides (`createLocale`). See [docs/i18n.md](./docs/i18n.md).

```ts
import { qcui, zhCN, setLocale } from 'qcui-vue'

app.use(qcui, { locale: zhCN })
// or switch at runtime:
setLocale('ja-JP')
```

## Theming & Dark Mode

QCUI exposes semantic `--qc-*` CSS custom properties and supports switching between light and dark themes via `useTheme`:

```ts
import { useTheme } from 'qcui-vue'

const { theme, setTheme, toggleTheme } = useTheme('light')
toggleTheme()
```

Or toggle the `data-qc-theme="dark"` attribute on `<html>` (or `.qc-dark` on a container).

## Components

- **Basic & Layout**: `QCIcon`, `QCButton`, `QCButtonGroup`, `QCCard`, `QCDivider`, `QCSpace`
- **Forms & Inputs**: `QCInput`, `QCTextarea`, `QCInputNumber`, `QCCheckbox`, `QCCheckboxGroup`, `QCRadio`, `QCRadioGroup`, `QCSwitch`, `QCSelect`, `QCSlider`, `QCForm`, `QCFormItem`
- **Data Display**: `QCBadge`, `QCTag`, `QCAvatar`, `QCProgress`, `QCSkeleton`, `QCEmpty`, `QCTable`, `QCTabs`, `QCTabPane`, `QCCollapse`, `QCCollapseItem`, `QCTree`
- **Navigation**: `QCBreadcrumb`, `QCBreadcrumbItem`, `QCPagination`, `QCDropdown`, `QCSteps`, `QCMenu`
- **Feedback & Overlays**: `QCAlert`, `QCSpinner`, `QCModal`, `QCDrawer`, `QCTooltip`, `QCPopover`, `QCToastContainer`, `toast` / `useToast`
- **Configuration**: `QCConfigProvider`

## Scripts

```bash
npm run dev        # Start interactive demo dev server
npm run test       # Run Vitest unit & component tests
npm run typecheck  # Run vue-tsc type checking
npm run build:lib  # Build ES/UMD bundles, style.css, and .d.ts files
npm run build:demo # Build the demo application
```

## License

MIT
