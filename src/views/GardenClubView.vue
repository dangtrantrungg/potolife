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
const { wishlistIds, user, isLoggedIn } = storeToRefs(shopStore)

const savedPlants = computed(() =>
  catalogProducts.filter((p) => wishlistIds.value.includes(p.id)),
)

const perks = computed(() => t('gardenClubPage.perks'))
</script>

<template>
  <main class="bg-cream text-forest min-h-screen py-12">
    <div class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 space-y-14">
      <!-- Garden Club Hero + Member Status / Join CTA -->
      <section class="max-w-2xl mx-auto text-center space-y-5">
        <PlantArt art="garden-club" alt="The Garden Club" />
        <span class="text-[12px] font-semibold tracking-[0.18em] uppercase text-forest/65 block">
          {{ t('gardenClubPage.eyebrow') }}
        </span>
        <h1 class="font-display font-normal text-4xl sm:text-5xl">{{ t('pages.gardenClubTitle') }}</h1>
        <p class="text-base font-light text-forest/80 leading-relaxed">
          {{ t('gardenClubPage.heroBody') }}
        </p>

        <!-- Logged-In Member Balance Card -->
        <div
          v-if="isLoggedIn && user"
          class="rounded-2xl bg-sand border border-border-warm p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-left"
        >
          <div>
            <span class="inline-block rounded-full bg-sage px-3 py-0.5 text-xs font-semibold text-sage-text mb-1.5">
              {{ user.tier === 'Seedling Member' ? t('auth.tierSeedling') : t('auth.tierMember') }}
            </span>
            <p class="text-xs uppercase tracking-wider text-forest/60">{{ t('gardenClubPage.yourBalance') }}</p>
            <p class="font-display text-3xl text-terracotta-dark">{{ user.rootsPoints }} Roots</p>
          </div>
          <RouterLink
            to="/account"
            class="rounded-full bg-forest hover:bg-terracotta-dark text-cream px-6 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap"
          >
            {{ t('gardenClubPage.viewAccountBtn') }}
          </RouterLink>
        </div>

        <!-- Logged-Out Join / Sign-In CTAs -->
        <div v-else class="flex flex-wrap items-center justify-center gap-3 pt-1">
          <RouterLink
            to="/account/login?mode=register"
            class="rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-7 py-3 text-xs sm:text-sm font-semibold transition-all hover:-translate-y-0.5"
          >
            {{ t('gardenClubPage.joinBtn') }}
          </RouterLink>
          <RouterLink
            to="/account/login?redirect=/garden-club"
            class="rounded-full border border-forest/35 hover:bg-forest hover:text-cream px-7 py-3 text-xs sm:text-sm font-semibold transition-colors"
          >
            {{ t('gardenClubPage.signInBtn') }}
          </RouterLink>
        </div>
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
            {{ t('gardenClubPage.discoverMore') }}
          </RouterLink>
        </div>

        <div v-if="!savedPlants.length" class="rounded-2xl bg-sand p-10 text-center space-y-3">
          <p class="font-display text-2xl">{{ t('gardenClubPage.emptyTitle') }}</p>
          <p class="text-sm font-light text-forest/75">{{ t('gardenClubPage.emptyBody') }}</p>
          <RouterLink
            to="/collections/all-plants"
            class="inline-block rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-7 py-2.5 text-xs font-semibold transition-colors"
          >
            {{ t('gardenClubPage.browseAll') }}
          </RouterLink>
        </div>

        <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          <ProductCard v-for="plant in savedPlants" :key="plant.id" :product="plant" />
        </div>
      </section>
    </div>
  </main>
</template>
