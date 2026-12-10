<script setup>
import { useI18n } from '@/composables/useI18n'

const { locale, setLocale } = useI18n()
</script>

<template>
  <div
    class="inline-flex items-center rounded-full border border-border-warm bg-white p-0.5 text-[11px] font-semibold tracking-wider uppercase"
    role="group"
    aria-label="Language switcher"
  >
    <button
      type="button"
      class="rounded-full px-2.5 py-1 transition-colors cursor-pointer"
      :class="locale === 'en' ? 'bg-forest text-cream' : 'text-forest/65 hover:text-forest'"
      @click="setLocale('en')"
    >
      EN
    </button>
    <button
      type="button"
      class="rounded-full px-2.5 py-1 transition-colors cursor-pointer"
      :class="locale === 'vi' ? 'bg-forest text-cream' : 'text-forest/65 hover:text-forest'"
      @click="setLocale('vi')"
    >
      VI
    </button>
  </div>
</template>
