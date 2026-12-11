<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useShopStore } from '@/stores/shop'
import { useCatalogStore } from '@/stores/catalog'
import { useI18n } from '@/composables/useI18n'
import { cartUpsells, freeGiftRule } from '@/data/cartData'
import PlantArt from '@/components/PlantArt.vue'
import ProductCard from '@/components/ProductCard.vue'

const shopStore = useShopStore()
const catalogStore = useCatalogStore()
const { t, tr } = useI18n()
const {
  cartItems,
  preDiscountSubtotal,
  freeGiftEligibleSubtotal,
  subtotal,
  totalSavings,
  freeGiftUnlocked,
  amountToFreeGift,
  christmasDelivery,
  giftOptionsOpen,
  giftNote,
} = storeToRefs(shopStore)
const { recentlyViewedProducts } = storeToRefs(catalogStore)

const progressPercent = computed(() => {
  const eligible = freeGiftEligibleSubtotal?.value ?? preDiscountSubtotal.value
  return Math.min(100, Math.round((eligible / freeGiftRule.threshold) * 100))
})

function itemHref(item) {
  return item.linkTo || (item.slug ? `/products/${item.slug}` : '/collections/all-plants')
}
</script>

<template>
  <main class="bg-cream text-forest min-h-screen py-12">
    <div class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10">
      <div class="flex flex-wrap items-baseline justify-between gap-3 mb-8">
        <h1 class="font-display font-normal text-3xl sm:text-4xl">{{ t('cart.yourCart') }}</h1>
        <RouterLink to="/collections/all-plants" class="text-sm underline underline-offset-4 hover:text-terracotta-dark whitespace-nowrap">
          {{ t('cart.continueShopping') }}
        </RouterLink>
      </div>

      <!-- Empty State -->
      <div v-if="!cartItems.length" class="rounded-2xl bg-sand p-12 text-center space-y-4">
        <p class="font-display text-3xl">{{ t('cart.emptyTitle') }}</p>
        <p class="text-sm font-light text-forest/75">{{ t('cart.emptySub') }}</p>
        <RouterLink
          to="/collections/all-plants"
          class="inline-block rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-8 py-3 text-xs sm:text-sm font-semibold transition-colors"
        >
          {{ t('cart.shopAll') }}
        </RouterLink>
      </div>

      <!-- 2-Column Dedicated Cart Layout -->
      <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <!-- Left Column: Items & Upsells -->
        <div class="lg:col-span-8 space-y-8">
          <!-- Free Gift Progress Bar -->
          <div class="rounded-2xl bg-sand/70 border border-border-warm p-4 sm:p-5">
            <div class="flex items-center justify-between text-xs font-semibold tracking-wider uppercase mb-2">
              <span>{{ t('cart.freeGiftTitle') }}</span>
              <span class="text-berry tabular-nums">{{ progressPercent }}%</span>
            </div>
            <div class="h-1.5 w-full rounded-full bg-border-warm overflow-hidden mb-2">
              <div
                class="h-full rounded-full transition-all duration-500"
                :class="freeGiftUnlocked ? 'bg-olive' : 'bg-terracotta'"
                :style="{ width: `${progressPercent}%` }"
              />
            </div>
            <p class="text-xs text-forest/75">
              <span v-if="freeGiftUnlocked" class="font-medium text-sage-text">
                {{ t('cart.unlockedMsg') }} {{ freeGiftRule.giftItem.name }}!
              </span>
              <span v-else>
                {{ t('cart.addWord') }} <strong>${{ amountToFreeGift.toFixed(2) }}</strong> {{ t('cart.moreToUnlock') }}
                <span class="opacity-70">{{ t('cart.freeGiftFootnote') }}</span>
              </span>
            </p>
          </div>

          <div class="divide-y divide-border-warm rounded-2xl bg-sand/55 border border-border-warm p-4 sm:p-6">
            <div v-for="item in cartItems" :key="item.lineKey" class="py-5 first:pt-0 last:pb-0 flex gap-3.5 sm:gap-5">
              <RouterLink
                :to="itemHref(item)"
                class="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-cream shrink-0 block"
              >
                <PlantArt :art="item.art" :alt="item.name" />
              </RouterLink>

              <div class="flex-1 min-w-0 flex flex-col sm:flex-row justify-between gap-3 sm:gap-4">
                <div class="min-w-0">
                  <RouterLink
                    :to="itemHref(item)"
                    class="text-base font-medium hover:text-terracotta-dark"
                  >
                    {{ item.name }}
                  </RouterLink>
                  <p class="text-xs text-forest/65 mt-1">{{ item.variantLabel }}</p>
                  <button
                    type="button"
                    class="mt-2 text-xs text-forest/60 hover:text-berry underline cursor-pointer"
                    @click="shopStore.removeFromCart(item.lineKey)"
                  >
                    {{ t('cart.remove') }}
                  </button>
                </div>

                <div class="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
                  <div class="inline-flex items-center rounded-full border border-border-warm bg-white h-8">
                    <button
                      type="button"
                      class="w-8 h-full hover:bg-sand rounded-l-full cursor-pointer"
                      @click="shopStore.updateQuantity(item.lineKey, -1)"
                    >
                      &minus;
                    </button>
                    <span class="px-3 text-xs font-semibold">{{ item.qty }}</span>
                    <button
                      type="button"
                      class="w-8 h-full hover:bg-sand rounded-r-full cursor-pointer"
                      @click="shopStore.updateQuantity(item.lineKey, 1)"
                    >
                      +
                    </button>
                  </div>

                  <div class="text-sm mt-0 sm:mt-2">
                    <span v-if="item.compareAt" class="text-xs line-through text-forest/45 mr-2">
                      ${{ (item.compareAt * item.qty).toFixed(2) }}
                    </span>
                    <span class="font-semibold">${{ (item.price * item.qty).toFixed(2) }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Unlocked Free Tote Bag -->
            <div v-if="freeGiftUnlocked" class="pt-5 flex items-center gap-4">
              <div class="w-16 h-16 rounded-xl overflow-hidden bg-cream shrink-0">
                <PlantArt :art="freeGiftRule.giftItem.art" :alt="freeGiftRule.giftItem.name" />
              </div>
              <div class="flex-1 min-w-0">
                <span class="inline-block rounded px-2 py-0.5 text-[11px] font-semibold bg-berry text-cream mb-1">
                  {{ tr(freeGiftRule.giftItem.badge) }}
                </span>
                <p class="text-sm font-medium text-forest">{{ freeGiftRule.giftItem.name }}</p>
              </div>
              <div class="text-right text-sm shrink-0">
                <span class="block text-xs line-through text-forest/45">${{ freeGiftRule.giftItem.compareAt.toFixed(2) }}</span>
                <span class="font-semibold text-sage-text">{{ t('cart.freeLabel') }}</span>
              </div>
            </div>
          </div>

          <!-- Goes Great With Upsells -->
          <div>
            <h2 class="font-display text-2xl mb-4">{{ t('cart.goesGreatWith') }}</h2>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div
                v-for="up in cartUpsells"
                :key="up.id"
                class="rounded-2xl bg-sand p-3.5 sm:p-4 flex flex-row sm:flex-col items-center sm:items-stretch justify-between gap-3.5"
              >
                <div class="w-16 h-16 sm:w-full sm:h-auto sm:aspect-[4/3] rounded-xl overflow-hidden bg-cream shrink-0">
                  <PlantArt :art="up.art" :alt="up.name" />
                </div>
                <div class="min-w-0 flex-1 flex flex-col justify-between gap-2">
                  <p class="text-xs sm:text-sm font-medium leading-snug text-forest">{{ up.name }}</p>
                  <div class="flex items-center justify-between gap-2 pt-1">
                    <span class="text-xs sm:text-sm font-semibold text-forest">${{ up.price.toFixed(2) }}</span>
                    <button
                      type="button"
                      class="rounded-full bg-forest text-cream px-3.5 py-1 text-xs font-semibold hover:bg-terracotta-dark cursor-pointer shrink-0 transition-colors"
                      @click="shopStore.addToCart(up, { size: 'One Size', potStyle: up.category, potColor: 'Standard', price: up.price })"
                    >
                      {{ t('product.add') }}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column: Summary Card -->
        <aside class="lg:col-span-4 rounded-2xl bg-sand p-6 space-y-5 border border-border-warm">
          <label class="flex items-center justify-between gap-3 cursor-pointer pb-4 border-b border-border-warm">
            <div>
              <p class="text-sm font-semibold">{{ t('cart.christmasTitle') }}</p>
              <p class="text-xs text-forest/70">{{ t('cart.christmasSub') }}</p>
            </div>
            <input v-model="christmasDelivery" type="checkbox" class="h-4 w-4 accent-forest cursor-pointer" />
          </label>

          <div>
            <button
              type="button"
              class="text-xs font-medium underline underline-offset-4 hover:text-terracotta-dark cursor-pointer"
              @click="giftOptionsOpen = !giftOptionsOpen"
            >
              {{ giftOptionsOpen ? t('cart.hideGift') : t('cart.addGift') }}
            </button>
            <div v-if="giftOptionsOpen" class="mt-3 rounded-xl bg-cream/70 p-3.5 space-y-2.5 border border-border-warm">
              <p class="text-xs font-semibold text-forest/80">
                {{ t('cart.giftCardTitle') }}
              </p>
              <input
                v-model="giftNote.to"
                type="text"
                :placeholder="t('cart.giftToPlaceholder')"
                class="w-full rounded-lg bg-white border border-border-warm px-3 py-2 text-xs focus:outline-none focus:border-forest/40"
              />
              <input
                v-model="giftNote.from"
                type="text"
                :placeholder="t('cart.giftFromPlaceholder')"
                class="w-full rounded-lg bg-white border border-border-warm px-3 py-2 text-xs focus:outline-none focus:border-forest/40"
              />
              <textarea
                v-model="giftNote.message"
                rows="3"
                :placeholder="t('cart.giftMessagePlaceholder')"
                class="w-full rounded-lg bg-white border border-border-warm px-3 py-2 text-xs focus:outline-none focus:border-forest/40"
              />
              <label class="flex items-center gap-2 text-xs text-forest/80 cursor-pointer">
                <input v-model="giftNote.emailPreview" type="checkbox" class="accent-forest" />
                <span>{{ t('cart.giftEmailPreview') }}</span>
              </label>
            </div>
          </div>

          <div class="pt-3 border-t border-border-warm space-y-2">
            <div class="flex items-baseline justify-between">
              <span class="text-sm font-medium">{{ t('cart.subtotal') }}</span>
              <div>
                <span v-if="totalSavings > 0" class="text-xs line-through text-forest/45 mr-2">
                  ${{ preDiscountSubtotal.toFixed(2) }}
                </span>
                <span class="text-xl font-semibold">${{ subtotal.toFixed(2) }}</span>
              </div>
            </div>
            <p class="text-xs text-forest/65">{{ t('cart.taxShipping') }}</p>
          </div>

          <RouterLink
            to="/checkout"
            class="block w-full rounded-full bg-terracotta hover:bg-terracotta-dark text-cream py-3 text-center text-sm font-semibold transition-colors"
          >
            {{ t('cart.checkout') }}
          </RouterLink>
          <RouterLink
            to="/collections/all-plants"
            class="block text-center text-xs font-medium underline underline-offset-4 hover:text-terracotta-dark"
          >
            {{ t('cart.continueShopping') }}
          </RouterLink>
        </aside>
      </div>

      <!-- Recently Viewed -->
      <section class="mt-16 pt-12 border-t border-border-warm">
        <h2 class="font-display text-3xl mb-8">{{ t('pdp.recentlyViewed') }}</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          <ProductCard v-for="rel in recentlyViewedProducts.slice(0, 4)" :key="rel.id" :product="rel" />
        </div>
      </section>
    </div>
  </main>
</template>
