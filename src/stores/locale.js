import { ref } from 'vue'
import { defineStore, acceptHMRUpdate } from 'pinia'
import { messages } from '@/data/i18n'

const STORAGE_KEY = 'potolife_locale'

function resolveInitialLocale() {
  if (typeof window === 'undefined') return 'en'
  const saved = window.localStorage.getItem(STORAGE_KEY)
  return saved === 'vi' || saved === 'en' ? saved : 'en'
}

export const useLocaleStore = defineStore('locale', () => {
  const locale = ref(resolveInitialLocale())

  if (typeof document !== 'undefined') {
    document.documentElement.lang = locale.value
  }

  function setLocale(next) {
    if (next !== 'en' && next !== 'vi') return
    locale.value = next
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, next)
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next
    }
  }

  function toggleLocale() {
    setLocale(locale.value === 'en' ? 'vi' : 'en')
  }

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

  return {
    locale,
    setLocale,
    toggleLocale,
    t,
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useLocaleStore, import.meta.hot))
}
