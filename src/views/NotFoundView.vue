<script setup>
import { RouterLink } from 'vue-router'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
</script>

<template>
  <main class="bg-cream text-forest min-h-[70vh] flex items-center justify-center px-6 py-16 text-center">
    <div class="max-w-md space-y-4">
      <span class="text-xs font-semibold tracking-[0.18em] uppercase text-terracotta-dark">404 &middot; PAGE NOT FOUND</span>
      <h1 class="font-display font-normal text-4xl sm:text-5xl">{{ t('pages.notFoundTitle') }}</h1>
      <p class="text-sm font-light text-forest/75">
        The page you are looking for has moved or no longer exists. Let us guide you back to the nursery.
      </p>
      <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
        <RouterLink
          to="/"
          class="rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-7 py-2.5 text-xs font-semibold transition-colors"
        >
          {{ t('pages.backHome') }}
        </RouterLink>
        <RouterLink
          to="/collections/all-plants"
          class="rounded-full border border-forest/35 px-7 py-2.5 text-xs font-semibold hover:bg-forest hover:text-cream transition-colors"
        >
          {{ t('nav.shopAllPlants') }}
        </RouterLink>
      </div>
    </div>
  </main>
</template>
