<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from '@/composables/useI18n'
import PlantArt from '@/components/PlantArt.vue'

const { t } = useI18n()
const pillars = computed(() => t('aboutPage.pillars'))
</script>

<template>
  <main class="bg-cream text-forest min-h-screen">
    <!-- Hero Mission -->
    <section class="mx-auto max-w-[900px] px-4 sm:px-8 pt-14 pb-10 text-center space-y-4">
      <span class="text-[12px] font-semibold tracking-[0.18em] uppercase text-forest/60 block">
        {{ t('aboutPage.eyebrow') }}
      </span>
      <h1 class="font-display font-normal text-4xl sm:text-5xl">{{ t('pages.aboutTitle') }}</h1>
      <p class="text-base font-light text-forest/80 leading-relaxed">
        {{ t('aboutPage.heroBody') }}
      </p>
    </section>

    <!-- Story Split -->
    <section class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      <div class="lg:col-span-6 aspect-[16/10] rounded-2xl overflow-hidden bg-sand">
        <PlantArt art="hero-living" alt="Nursery greenhouse story" />
      </div>
      <div class="lg:col-span-6 space-y-4">
        <h2 class="font-display text-3xl sm:text-4xl">{{ t('aboutPage.storyTitle') }}</h2>
        <p class="text-base font-light text-forest/80 leading-relaxed">
          {{ t('aboutPage.storyBody') }}
        </p>
        <div class="flex flex-wrap gap-3 pt-2">
          <RouterLink
            to="/collections/all-plants"
            class="rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-7 py-2.5 text-xs font-semibold transition-colors"
          >
            {{ t('aboutPage.ctaShop') }}
          </RouterLink>
          <RouterLink
            to="/shipping-faq"
            class="rounded-full border border-forest/35 px-7 py-2.5 text-xs font-semibold hover:bg-forest hover:text-cream transition-colors"
          >
            {{ t('aboutPage.ctaGuarantee') }}
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 4 Differentiator Pillars -->
    <section class="bg-sand/70 py-14 my-8">
      <div class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10">
        <h2 class="font-display text-3xl sm:text-4xl text-center mb-10">{{ t('aboutPage.diffTitle') }}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="item in pillars" :key="item.title" class="rounded-2xl bg-cream p-6 border border-border-warm">
            <h3 class="font-display text-2xl mb-2">{{ item.title }}</h3>
            <p class="text-sm font-light text-forest/80 leading-relaxed">{{ item.body }}</p>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
