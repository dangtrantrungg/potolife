import { storeToRefs } from 'pinia'
import { useLocaleStore } from '@/stores/locale'
import { messages } from '@/data/i18n'
import { translateDynamicLabel } from '@/data/i18nExtra'

/**
 * Provides reactive locale state, translator helper, and switcher actions.
 * Resolves directly against the live `messages` ES module binding so Vite HMR
 * updates new keys immediately without stale Pinia closures.
 */
export function useI18n() {
  const store = useLocaleStore()
  const { locale } = storeToRefs(store)

  function t(path) {
    const parts = path.split('.')
    let cur = messages[locale.value]
    for (const part of parts) {
      if (cur == null) break
      cur = cur[part]
    }
    if (cur !== undefined) return cur

    let fallback = messages.en
    for (const part of parts) {
      if (fallback == null) return path
      fallback = fallback[part]
    }
    return fallback ?? path
  }

  function tr(rawLabel) {
    return translateDynamicLabel(locale.value, rawLabel)
  }

  return {
    locale,
    t,
    tr,
    setLocale: store.setLocale,
    toggleLocale: store.toggleLocale,
  }
}
