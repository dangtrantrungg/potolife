<script setup>
import { RouterLink } from 'vue-router'
import { useI18n } from '@/composables/useI18n'
import PlantArt from './PlantArt.vue'

const { t, tr } = useI18n()

defineProps({
  title: {
    type: String,
    required: true,
  },
  items: {
    type: Array,
    required: true,
  },
})

function collectionPath(id) {
  if (['best-sellers', 'pet-friendly', 'holiday', 'indoor-plants', 'patio-plants'].includes(id)) {
    return `/collections/${id}`
  }
  if (id === 'gifting' || id === 'personalized') return '/collections/plant-gifts'
  if (id === 'easy-care') return { path: '/collections/all-plants', query: { care: 'Easy' } }
  const keywordMap = {
    orchids: 'orchid',
    'snake-plants': 'snake',
    bromeliads: 'bromeliad',
    'air-plants': 'airplant',
    ficus: 'ficus',
    succulents: 'succulent',
  }
  if (keywordMap[id]) {
    return { path: '/collections/all-plants', query: { q: keywordMap[id] } }
  }
  return '/collections/all-plants'
}
</script>

<template>
  <section class="reveal-section mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-12 lg:py-[60px]">
    <div class="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 mb-7 lg:mb-10">
      <h2 class="font-display font-normal text-2xl sm:text-[38px] text-forest">
        {{ title }}
      </h2>
      <RouterLink
        to="/collections/all-plants"
        class="text-xs sm:text-sm font-medium text-forest underline underline-offset-4 hover:text-terracotta-dark transition-colors whitespace-nowrap shrink-0"
      >
        {{ t('nav.shopAllPlants') }} &rarr;
      </RouterLink>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-[22px]">
      <RouterLink
        v-for="cat in items"
        :key="cat.id"
        :to="collectionPath(cat.id)"
        class="group flex flex-col items-center text-center"
      >
        <div class="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-sand mb-3 shadow-xs">
          <div class="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none">
            <PlantArt :art="cat.art" :alt="tr(cat.label)" />
          </div>
          <div
            v-if="cat.hoverArt && cat.hoverArt !== cat.art"
            aria-hidden="true"
            class="absolute inset-0 opacity-0 scale-[1.04] transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:scale-100 motion-reduce:transition-none motion-reduce:transform-none"
          >
            <PlantArt :art="cat.hoverArt" :alt="`${tr(cat.label)} alternate view`" />
          </div>
        </div>
        <span class="text-sm font-medium text-forest group-hover:text-terracotta-dark transition-colors">
          {{ tr(cat.label) }}
        </span>
      </RouterLink>
    </div>
  </section>
</template>
