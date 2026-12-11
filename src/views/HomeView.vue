<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useReveal } from '@/composables/useReveal'
import { useI18n } from '@/composables/useI18n'
import { useShopStore } from '@/stores/shop'
import {
  trustItems,
  collectionCategories,
  plantTypeCategories,
  bestSellers,
  newArrivals,
  personalizedGifts,
  splitBanners,
  pressNames,
  dualPromos,
} from '@/data/homeData'
import HeroCarousel from '@/components/HeroCarousel.vue'
import CategoryRow from '@/components/CategoryRow.vue'
import ProductCard from '@/components/ProductCard.vue'
import SplitBanner from '@/components/SplitBanner.vue'
import InspireHotspots from '@/components/InspireHotspots.vue'
import TestimonialsAndJournal from '@/components/TestimonialsAndJournal.vue'
import PlantArt from '@/components/PlantArt.vue'

const pageRef = ref(null)
useReveal(pageRef)
const { t } = useI18n()
const { isLoggedIn } = storeToRefs(useShopStore())

const localizedPersonalizedBanner = computed(() => ({
  ...splitBanners.personalized,
  eyebrow: t('home.splitPersonalizedEyebrow'),
  title: t('home.splitPersonalizedTitle'),
  body: t('home.splitPersonalizedBody'),
  ctaLabel: t('home.splitPersonalizedCta'),
}))

const localizedSubBanner = computed(() => ({
  ...splitBanners.subscription,
  eyebrow: t('home.splitSubEyebrow'),
  title: t('home.splitSubTitle'),
  body: t('home.splitSubBody'),
  ctaLabel: t('home.splitSubCta'),
}))
</script>

<template>
  <main ref="pageRef" class="bg-cream text-forest overflow-x-clip">
    <!-- Section 3: Hero Slideshow -->
    <HeroCarousel />

    <!-- Section 4: Trust / Value Proposition Bar -->
    <section class="bg-forest text-cream py-8 lg:py-10">
      <div class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
        <div v-for="(item, idx) in trustItems" :key="item.id" class="flex flex-col items-center gap-2.5">
          <svg class="w-7 h-7 text-sage" fill="none" stroke="currentColor" stroke-width="1.4" viewBox="0 0 24 24">
            <path
              v-if="item.icon === 'truck'"
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3 7h11v9H3V7Zm11 3h4l3 3v3h-7v-6ZM7 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
            />
            <path
              v-else-if="item.icon === 'shield'"
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Zm-2.5 9 1.8 1.8 3.7-3.8"
            />
            <path
              v-else-if="item.icon === 'chat'"
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V16H6.5A2.5 2.5 0 0 1 4 13.5v-7Z"
            />
            <path
              v-else
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M19 5c-6.5 0-12 3.5-12 11 0 1.2.2 2.2.5 3 6.5 0 11.5-4.5 11.5-14Zm0 0-9 9"
            />
          </svg>
          <p class="text-xs sm:text-[14px] font-medium tracking-wide text-cream/95">{{ t('home.trust')[idx] }}</p>
        </div>
      </div>
    </section>

    <!-- Section 5: Shop By Collection -->
    <CategoryRow :title="t('home.shopByCollection')" :items="collectionCategories" />

    <!-- Section 6: Best Selling Plants -->
    <section id="best-sellers" class="reveal-section mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-10 lg:py-[54px]">
      <h2 class="font-display font-normal text-3xl sm:text-[38px] text-forest text-center mb-8 lg:mb-10">
        {{ t('home.bestSellingPlants') }}
      </h2>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-[22px]">
        <ProductCard v-for="product in bestSellers" :key="product.id" :product="product" />
      </div>
      <div class="text-center mt-9">
        <RouterLink
          to="/collections/best-sellers"
          class="inline-block rounded-full border border-forest/35 px-8 py-2.5 text-xs sm:text-sm font-medium text-forest hover:bg-forest hover:text-cream transition-colors duration-300"
        >
          {{ t('home.viewAll') }}
        </RouterLink>
      </div>
    </section>

    <!-- Section 7: New Arrivals -->
    <section class="reveal-section mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-10 lg:py-[54px]">
      <h2 class="font-display font-normal text-3xl sm:text-[38px] text-forest text-center mb-8 lg:mb-10">
        {{ t('home.newArrivals') }}
      </h2>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-[22px]">
        <ProductCard v-for="product in newArrivals" :key="product.id" :product="product" />
      </div>
      <div class="text-center mt-9">
        <RouterLink
          to="/collections/new-arrivals"
          class="inline-block rounded-full border border-forest/35 px-8 py-2.5 text-xs sm:text-sm font-medium text-forest hover:bg-forest hover:text-cream transition-colors duration-300"
        >
          {{ t('home.viewAll') }}
        </RouterLink>
      </div>
    </section>

    <!-- Section 8: Split Promotional Banner #1 — Personalized Gifts -->
    <SplitBanner :banner="localizedPersonalizedBanner" />

    <!-- Section 9: Personalized Plant Gifts -->
    <section id="personalized-gifts" class="reveal-section mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-10 lg:py-[54px]">
      <h2 class="font-display font-normal text-3xl sm:text-[38px] text-forest text-center mb-8 lg:mb-10">
        {{ t('home.personalizedPlantGifts') }}
      </h2>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-[22px]">
        <ProductCard v-for="product in personalizedGifts" :key="product.id" :product="product" />
      </div>
      <div class="text-center mt-9">
        <RouterLink
          to="/collections/plant-gifts"
          class="inline-block rounded-full border border-forest/35 px-8 py-2.5 text-xs sm:text-sm font-medium text-forest hover:bg-forest hover:text-cream transition-colors duration-300"
        >
          {{ t('home.viewAll') }}
        </RouterLink>
      </div>
    </section>

    <!-- Section 10: Split Promotional Banner #2 — Gift Plant Subscription -->
    <SplitBanner :banner="localizedSubBanner" />

    <!-- Section 11: Shop By Plant Type -->
    <CategoryRow :title="t('home.shopByPlantType')" :items="plantTypeCategories" />

    <!-- Section 12: Plant Quiz Banner — Find Your Perfect Plant -->
    <section id="plant-quiz" class="reveal-section mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-10">
      <div class="relative rounded-2xl overflow-hidden min-h-[380px] sm:min-h-[430px] flex items-center justify-center sm:justify-end p-4 sm:p-10 lg:p-14 bg-sand">
        <div class="absolute inset-0">
          <PlantArt art="living-room" alt="Find your perfect indoor plant living room" />
        </div>
        <div class="relative z-10 w-full max-w-md rounded-2xl bg-cream/95 backdrop-blur-xs p-5 sm:p-9 shadow-md">
          <span class="text-[12px] font-semibold tracking-[0.18em] uppercase text-forest/65 block mb-2">
            {{ t('home.quizEyebrow') }}
          </span>
          <h2 class="font-display font-normal text-3xl sm:text-[36px] leading-tight text-forest mb-3">
            {{ t('home.quizTitle') }}
          </h2>
          <p class="text-sm font-light text-forest/80 leading-relaxed mb-6">
            {{ t('home.quizBody') }}
          </p>
          <RouterLink
            to="/plant-quiz"
            class="inline-block rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-8 py-3 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5"
          >
            {{ t('home.takeQuiz') }}
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Section 13: Press Strip — You've Probably Seen Us On -->
    <section class="reveal-section mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-10 lg:py-14">
      <p class="text-xs font-semibold tracking-[0.18em] uppercase text-forest/65 text-center mb-7">
        {{ t('home.seenOn') }}
      </p>
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div
          v-for="press in pressNames"
          :key="press.name"
          class="rounded-xl bg-sand/85 border border-border-warm h-20 px-4 flex items-center justify-center text-forest/80 hover:text-forest hover:bg-sand transition-colors"
        >
          <span :class="press.style">{{ press.name }}</span>
        </div>
      </div>
    </section>

    <!-- Section 14: Shoppable Lifestyle Section — Get Inspired -->
    <InspireHotspots />

    <!-- Section 15: Loyalty Rewards — The Garden Club -->
    <section id="garden-club" class="reveal-section mx-auto max-w-[780px] px-4 sm:px-8 py-14 text-center">
      <div class="mb-5">
        <PlantArt art="garden-club" alt="The Garden Club botanical illustration" />
      </div>
      <span class="text-[12px] font-semibold tracking-[0.18em] uppercase text-forest/60 block mb-2">
        {{ t('home.loyaltyEyebrow') }}
      </span>
      <h2 class="font-display font-normal text-3xl sm:text-[40px] text-forest mb-3">{{ t('home.gardenClubTitle') }}</h2>
      <p class="text-base font-light text-forest/80 leading-relaxed mb-7">
        {{ t('home.gardenClubBody') }}
      </p>
      <RouterLink
        :to="isLoggedIn ? '/account' : '/account/login?mode=register'"
        class="inline-block rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-8 py-3 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5"
      >
        {{ isLoggedIn ? t('home.myAccountCta') : t('home.createMyAccount') }}
      </RouterLink>
      <hr class="mt-14 border-border-warm" />
    </section>

    <!-- Section 16: 2-Column Dual Category Promo Grid -->
    <section class="reveal-section mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-10 lg:py-14">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          v-for="card in dualPromos"
          :key="card.id"
          class="group rounded-2xl p-6 sm:p-8 xl:p-9 flex flex-col-reverse sm:flex-row items-center justify-between gap-5 sm:gap-6 overflow-hidden"
          :class="card.bgClass"
        >
          <div class="min-w-0 flex-1 text-center sm:text-left sm:max-w-xs">
            <h3 class="font-display font-normal text-3xl sm:text-[34px] xl:text-[36px] leading-tight mb-2">
              {{ card.id === 'indoor' ? t('home.indoorTitle') : t('home.patioTitle') }}
            </h3>
            <p class="text-sm font-light opacity-90 leading-relaxed mb-5 sm:mb-6">
              {{ card.id === 'indoor' ? t('home.indoorSub') : t('home.patioSub') }}
            </p>
            <RouterLink
              :to="card.id === 'indoor' ? '/collections/indoor-plants' : '/collections/patio-plants'"
              class="inline-block rounded-full px-7 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
              :class="card.btnClass"
            >
              {{ card.id === 'indoor' ? t('home.shopIndoor') : t('home.shopPatio') }}
            </RouterLink>
          </div>
          <div class="w-32 h-32 sm:w-40 sm:h-40 lg:w-36 lg:h-36 xl:w-44 xl:h-44 rounded-full overflow-hidden shrink-0 ring-4 ring-white/15">
            <div class="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
              <PlantArt :art="card.art" :alt="card.title" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sections 17 & 18: Testimonials & Editorial Blog -->
    <TestimonialsAndJournal />
  </main>
</template>
