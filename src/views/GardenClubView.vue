<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useShopStore } from '@/stores/shop'
import { useI18n } from '@/composables/useI18n'
import { catalogProducts } from '@/data/catalogData'
import PlantArt from '@/components/PlantArt.vue'
import ProductCard from '@/components/ProductCard.vue'

const shopStore = useShopStore()
const { t } = useI18n()
const { wishlistIds } = storeToRefs(shopStore)

const savedPlants = computed(() =>
  catalogProducts.filter((p) => wishlistIds.value.includes(p.id)),
)

const perks = [
  { title: 'Earn 10 Roots Per $1', desc: 'Redeem points toward ceramic upgrades and care accessories.' },
  { title: 'Early Seasonal Drops', desc: '48-hour first access to rare foliage and holiday releases.' },
  { title: 'Birthday Bonus Gift', desc: 'Celebrate your birthday month with a complimentary surprise treat.' },
]
</script>

<template>
  <main class="bg-cream text-forest min-h-screen py-12">
    <div class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 space-y-14">
      <!-- Garden Club Hero -->
      <section class="max-w-2xl mx-auto text-center space-y-4">
        <PlantArt art="garden-club" alt="The Garden Club" />
        <span class="text-[12px] font-semibold tracking-[0.18em] uppercase text-forest/65 block">
          LOYALTY REWARDS &amp; WISHLIST
        </span>
        <h1 class="font-display font-normal text-4xl sm:text-5xl">{{ t('pages.gardenClubTitle') }}</h1>
        <p class="text-base font-light text-forest/80 leading-relaxed">
          Collect roots on every order and keep track of your favorite nursery plants saved across your wishlist.
        </p>
      </section>

      <!-- 3 Perks -->
      <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div v-for="perk in perks" :key="perk.title" class="rounded-2xl bg-sand p-7 text-center space-y-2">
          <h2 class="font-display text-2xl">{{ perk.title }}</h2>
          <p class="text-sm font-light text-forest/80">{{ perk.desc }}</p>
        </div>
      </section>

      <!-- Saved Wishlist Section -->
      <section class="pt-6 border-t border-border-warm space-y-6">
        <div class="flex flex-wrap items-baseline justify-between gap-3">
          <h2 class="font-display text-2xl sm:text-3xl">{{ t('pages.savedWishlistTitle') }} ({{ savedPlants.length }})</h2>
          <RouterLink to="/collections/all-plants" class="text-sm underline underline-offset-4 hover:text-terracotta-dark whitespace-nowrap">
            Discover more plants
          </RouterLink>
        </div>

        <div v-if="!savedPlants.length" class="rounded-2xl bg-sand p-10 text-center space-y-3">
          <p class="font-display text-2xl">No saved plants yet</p>
          <p class="text-sm font-light text-forest/75">Tap the heart icon on any plant card to save it here.</p>
          <RouterLink
            to="/collections/all-plants"
            class="inline-block rounded-full bg-terracotta text-cream px-7 py-2.5 text-xs font-semibold"
          >
            Browse All Plants
          </RouterLink>
        </div>

        <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          <ProductCard v-for="plant in savedPlants" :key="plant.id" :product="plant" />
        </div>
      </section>
    </div>
  </main>
</template>
