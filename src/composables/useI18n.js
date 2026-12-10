import { storeToRefs } from 'pinia'
import { useLocaleStore } from '@/stores/locale'

/**
 * Provides reactive locale state, translator helper, and switcher actions.
 */
export function useI18n() {
  const store = useLocaleStore()
  const { locale } = storeToRefs(store)

  return {
    locale,
    t: store.t,
    setLocale: store.setLocale,
    toggleLocale: store.toggleLocale,
  }
}
