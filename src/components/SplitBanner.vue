<script setup>
import { RouterLink } from 'vue-router'
import PlantArt from './PlantArt.vue'

defineProps({
  banner: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <section class="reveal-section mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-10 lg:py-14">
    <div class="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
      <!-- Copy Column (~40%) -->
      <div
        class="lg:col-span-5 flex flex-col items-start min-w-0"
        :class="banner.reverse ? 'lg:order-2' : 'lg:order-1'"
      >
        <span class="text-[12px] font-semibold tracking-[0.18em] uppercase text-forest/65 mb-3">
          {{ banner.eyebrow }}
        </span>
        <h2 class="font-display font-normal text-3xl sm:text-[42px] leading-[1.12] text-forest mb-4 break-words">
          {{ banner.title }}
        </h2>
        <p class="text-base font-light text-forest/80 leading-relaxed mb-7 max-w-md">
          {{ banner.body }}
        </p>
        <RouterLink
          :to="banner.ctaLabel.toLowerCase().includes('subscription') ? '/subscriptions' : '/collections/plant-gifts'"
          class="rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-8 py-3 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5"
        >
          {{ banner.ctaLabel }}
        </RouterLink>
      </div>

      <!-- Media Column (~60%) -->
      <div
        class="lg:col-span-7 overflow-hidden rounded-2xl aspect-[16/10] bg-sand group"
        :class="banner.reverse ? 'lg:order-1' : 'lg:order-2'"
      >
        <div class="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
          <PlantArt :art="banner.art" :alt="banner.title" />
        </div>
      </div>
    </div>
  </section>
</template>
