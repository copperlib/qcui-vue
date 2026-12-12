import { computed, inject, ref, type ComputedRef, type InjectionKey } from 'vue'
import { deDE } from './lang/de-DE'
import { enUS } from './lang/en-US'
import { esES } from './lang/es-ES'
import { frFR } from './lang/fr-FR'
import { jaJP } from './lang/ja-JP'
import { koKR } from './lang/ko-KR'
import { zhCN } from './lang/zh-CN'
import { zhTW } from './lang/zh-TW'
import type { DeepPartial, QCLocale, QCLocaleMessages } from './types'

export const LOCALE_KEY: InjectionKey<ComputedRef<QCLocale>> = Symbol('qc-locale')

export const locales: Record<string, QCLocale> = {
  'en-US': enUS,
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  'ja-JP': jaJP,
  'ko-KR': koKR,
  'es-ES': esES,
  'fr-FR': frFR,
  'de-DE': deDE,
}

const globalLocale = ref<QCLocale>(enUS)

function mergeMessages(
  base: QCLocaleMessages,
  overrides: DeepPartial<QCLocaleMessages>,
): QCLocaleMessages {
  const result: Record<string, Record<string, string>> = {}
  for (const section of Object.keys(base) as Array<keyof QCLocaleMessages>) {
    result[section] = {
      ...base[section],
      ...(overrides[section] ?? {}),
    }
  }
  return result as unknown as QCLocaleMessages
}

/** Create a complete locale pack by deep-merging partial overrides over a base locale (default en-US). */
export function createLocale(
  name: string,
  overrides: DeepPartial<QCLocaleMessages>,
  base: QCLocale = enUS,
): QCLocale {
  return {
    name,
    messages: mergeMessages(base.messages, overrides),
  }
}

/** Register a custom locale pack into the global locale registry by name. */
export function registerLocale(locale: QCLocale): void {
  locales[locale.name] = locale
}

/** Resolve a locale name or object into a complete QCLocale pack (falls back to en-US). */
export function resolveLocale(input?: QCLocale | string): QCLocale {
  if (!input) return enUS
  if (typeof input === 'string') {
    return locales[input] ?? enUS
  }
  return input
}

/** Set the global QCUI locale used by all components outside a scoped QCConfigProvider. */
export function setLocale(locale: QCLocale | string): void {
  const resolved = resolveLocale(locale)
  if (typeof locale !== 'string') {
    registerLocale(resolved)
  }
  globalLocale.value = resolved
}

function getNestedMessage(messages: QCLocaleMessages, path: string): string | undefined {
  const parts = path.split('.')
  let curr: unknown = messages
  for (const part of parts) {
    if (curr && typeof curr === 'object' && part in (curr as Record<string, unknown>)) {
      curr = (curr as Record<string, unknown>)[part]
    } else {
      return undefined
    }
  }
  return typeof curr === 'string' ? curr : undefined
}

function formatMessage(template: string, params?: Record<string, string | number>): string {
  if (!params) return template
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in params ? String(params[key]) : `{${key}}`,
  )
}

/** Access reactive locale state and translation helper `t(path, params)` for the current provider scope. */
export function useLocale() {
  const injected = inject(LOCALE_KEY, null)
  const locale = computed<QCLocale>(() => injected?.value ?? globalLocale.value)
  const localeName = computed(() => locale.value.name)

  const t = (path: string, params?: Record<string, string | number>): string => {
    const template =
      getNestedMessage(locale.value.messages, path) ??
      getNestedMessage(enUS.messages, path) ??
      path
    return formatMessage(template, params)
  }

  return {
    locale,
    localeName,
    setLocale,
    t,
  }
}
