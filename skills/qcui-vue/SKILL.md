---
name: qcui-vue
description: >-
  Guide and API reference for building Vue 3 UIs with qcui-vue (44 QC* components,
  CSS token theming, dark mode, and 8-locale i18n). Use when the user creates or edits
  Vue 3 components using qcui-vue, asks how to use QCButton/QCInput/QCSelect/QCForm/QCTable/
  QCMenu/QCTree/QCModal/QCDrawer/toast/QCConfigProvider, or configures themes and i18n.
---

# qcui-vue Skill

`qcui-vue` is a Quick & Compact Vue 3 + TypeScript UI library (44 components, zero runtime deps beyond Vue `^3.3.0`, CSS custom property theming, built-in 8-locale i18n).

## 1. Setup

Always import the stylesheet once at app entry:

```ts
import { createApp } from 'vue'
import { qcui, enUS } from 'qcui-vue' // optional locale: zhCN, zhTW, jaJP, koKR, esES, frFR, deDE
import 'qcui-vue/style.css'
import App from './App.vue'

createApp(App).use(qcui, { locale: enUS }).mount('#app')
```

Or import components individually (tree-shakable, still import `qcui-vue/style.css`):

```vue
<script setup lang="ts">
import { QCButton, QCInput, toast } from 'qcui-vue'
</script>
```

## 2. 44-Component Decision Map

| Need | Component(s) | Reference |
| :--- | :--- | :--- |
| Icons, buttons, button groups | `QCIcon`, `QCButton`, `QCButtonGroup` | [basic-layout.md](./references/basic-layout.md) |
| Cards, separators, flex spacing | `QCCard`, `QCDivider`, `QCSpace` | [basic-layout.md](./references/basic-layout.md) |
| Text, multiline, numeric input | `QCInput`, `QCTextarea`, `QCInputNumber` | [forms-validation.md](./references/forms-validation.md) |
| Checkboxes, radios, switch, slider | `QCCheckbox`, `QCCheckboxGroup`, `QCRadio`, `QCRadioGroup`, `QCSwitch`, `QCSlider` | [forms-validation.md](./references/forms-validation.md) |
| Single / multi searchable select | `QCSelect` | [forms-validation.md](./references/forms-validation.md) |
| Validated forms (sync/async rules) | `QCForm`, `QCFormItem` | [forms-validation.md](./references/forms-validation.md) |
| Badges, tags, avatars, progress | `QCBadge`, `QCTag`, `QCAvatar`, `QCProgress` | [data-display.md](./references/data-display.md) |
| Loading skeleton, empty state | `QCSkeleton`, `QCEmpty` | [data-display.md](./references/data-display.md) |
| Sortable/selectable data table | `QCTable` | [data-display.md](./references/data-display.md) |
| Tabs, accordion/collapse | `QCTabs`, `QCTabPane`, `QCCollapse`, `QCCollapseItem` | [data-display.md](./references/data-display.md) |
| Hierarchical checkable tree | `QCTree` | [data-display.md](./references/data-display.md) |
| Breadcrumbs, pagination, steps | `QCBreadcrumb`, `QCBreadcrumbItem`, `QCPagination`, `QCSteps` | [navigation.md](./references/navigation.md) |
| Dropdown menu, sidebar/top menu | `QCDropdown`, `QCMenu` | [navigation.md](./references/navigation.md) |
| Inline alerts, loading spinner | `QCAlert`, `QCSpinner` | [feedback-overlays.md](./references/feedback-overlays.md) |
| Modals, drawers, hints, popovers | `QCModal`, `QCDrawer`, `QCTooltip`, `QCPopover` | [feedback-overlays.md](./references/feedback-overlays.md) |
| Imperative toast notifications | `QCToastContainer`, `toast` / `useToast()` | [feedback-overlays.md](./references/feedback-overlays.md) |
| Scoped locale / dark theme wrapper | `QCConfigProvider` | [theming-i18n.md](./references/theming-i18n.md) |

## 3. Critical Rules & Gotchas

1. **Always import `qcui-vue/style.css`** (or `qcui-vue/dist/style.css`) once; without it components have no layout or theme tokens.
2. **Forms**: `QCFormItem`'s `prop` must match a key on `QCForm`'s `:model` object. Call `await formRef.value?.validate()` before submitting.
3. **Table slots**: Customize cells via `#cell-{columnKey}="{ row, value, index }"` and headers via `#header-{columnKey}="{ column }"`. Selection binds `v-model:selected-keys`.
4. **Overlays & Unit Tests**: `QCModal` and `QCDrawer` default to `teleport="body"`; pass `:teleport="false"` in Vitest/Vue Test Utils when asserting inside `wrapper.find(...)`.
5. **Toasts**: Call `toast.success(...)` / `toast.error(...)` directly; mount `<QCToastContainer />` at app root (or let `toast` lazy-mount one in browser DOM).
6. **Theming & i18n**: Use `useTheme()` (`light`/`dark`), `setLocale('zh-CN')`, or `<QCConfigProvider :locale="frFR" theme="dark">` for scoped subtrees.

## 4. Golden Examples (Load When Scaffolding Pages)

- Full CRUD table page: [crud-page.vue](./examples/crud-page.vue)
- Admin shell with `QCMenu` + `QCTree` + i18n + dark mode: [admin-layout.vue](./examples/admin-layout.vue)
- Validated form with all controls: [validated-form.vue](./examples/validated-form.vue)

## 5. Verification Checklist

After generating or updating code using `qcui-vue`:
- Run `npm run typecheck` (`vue-tsc --noEmit`) to verify all component props, events, and slots.
- Run `npm test` (or `npm run build`) to confirm clean bundling.
