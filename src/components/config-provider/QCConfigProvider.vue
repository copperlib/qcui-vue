<script setup lang="ts">
import { computed, inject, provide } from 'vue'
import { LOCALE_KEY, resolveLocale, useLocale } from '../../locale'
import type { QCLocale } from '../../locale/types'
import type { QCTheme } from '../../utils/types'

defineOptions({ name: 'QCConfigProvider' })

const props = withDefaults(
  defineProps<{
    locale?: QCLocale | string
    theme?: QCTheme
    tag?: string
  }>(),
  {
    tag: 'div',
  },
)

const parentLocale = inject(LOCALE_KEY, null)
const { locale: globalOrParent } = useLocale()

const providedLocale = computed<QCLocale>(() => {
  if (props.locale !== undefined) {
    return resolveLocale(props.locale)
  }
  return parentLocale?.value ?? globalOrParent.value
})

provide(LOCALE_KEY, providedLocale)
</script>

<template>
  <component
    :is="tag"
    class="qc-config-provider"
    :class="{ 'qc-dark': theme === 'dark' }"
    :data-qc-theme="theme || undefined"
  >
    <slot />
  </component>
</template>
