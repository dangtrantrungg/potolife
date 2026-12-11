<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useShopStore } from '@/stores/shop'
import { useI18n } from '@/composables/useI18n'
import { freeGiftRule } from '@/data/cartData'
import PlantArt from '@/components/PlantArt.vue'

const shopStore = useShopStore()
const { t } = useI18n()
const { cartItems, subtotal, preDiscountSubtotal, freeGiftUnlocked, christmasDelivery, giftNote } =
  storeToRefs(shopStore)

const orderPlaced = ref(false)
const shipping = ref({ fullName: '', email: '', address: '', city: '', zip: '' })

function placeMockOrder() {
  orderPlaced.value = true
  shopStore.cartItems = []
  shopStore.showToast('Mock order #POTO-2026-8412 confirmed!')
}
</script>

<template>
  <main class="bg-cream text-forest min-h-screen py-12">
    <div class="mx-auto max-w-[1120px] px-4 sm:px-8">
      <!-- Confirmation State -->
      <div v-if="orderPlaced" class="max-w-lg mx-auto rounded-2xl bg-sand p-10 text-center space-y-4">
        <span class="inline-block rounded-full bg-sage px-3 py-1 text-xs font-semibold text-sage-text">
          {{ t('cart.orderConfirmed') }}
        </span>
        <h1 class="font-display text-4xl">{{ t('cart.thankYou') }}, {{ shipping.fullName || 'Plant Friend' }}!</h1>
        <p class="text-sm font-light text-forest/80">
          Mock Order <strong>#POTO-2026-8412</strong> has been created for UI preview (no real payment processed).
        </p>
        <RouterLink
          to="/collections/all-plants"
          class="inline-block rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-8 py-3 text-xs font-semibold"
        >
          {{ t('cart.continueBrowsing') }}
        </RouterLink>
      </div>

      <!-- Empty Cart Fallback -->
      <div v-else-if="!cartItems.length" class="max-w-lg mx-auto rounded-2xl bg-sand p-10 text-center space-y-4">
        <h1 class="font-display text-3xl">{{ t('cart.emptyTitle') }}</h1>
        <RouterLink
          to="/collections/all-plants"
          class="inline-block rounded-full bg-terracotta text-cream px-8 py-3 text-xs font-semibold"
        >
          {{ t('cart.shopAll') }}
        </RouterLink>
      </div>

      <!-- 2-Column Checkout Preview -->
      <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <form class="lg:col-span-7 space-y-6" @submit.prevent="placeMockOrder">
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <h1 class="font-display text-3xl sm:text-4xl">{{ t('cart.checkoutTitle') }}</h1>
            <RouterLink to="/cart" class="text-xs underline whitespace-nowrap">{{ t('cart.backToCart') }}</RouterLink>
          </div>

          <div class="rounded-2xl bg-sand/55 border border-border-warm p-4 sm:p-6 space-y-4">
            <h2 class="text-sm font-semibold text-forest">{{ t('cart.shippingDetails') }}</h2>
            <input
              v-model="shipping.fullName"
              type="text"
              required
              :placeholder="t('cart.fullNamePlaceholder')"
              class="w-full h-11 rounded-full bg-white border border-border-warm px-5 text-sm"
            />
            <input
              v-model="shipping.email"
              type="email"
              required
              :placeholder="t('cart.emailPlaceholder')"
              class="w-full h-11 rounded-full bg-white border border-border-warm px-5 text-sm"
            />
            <input
              v-model="shipping.address"
              type="text"
              required
              :placeholder="t('cart.addressPlaceholder')"
              class="w-full h-11 rounded-full bg-white border border-border-warm px-5 text-sm"
            />
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                v-model="shipping.city"
                type="text"
                required
                :placeholder="t('cart.cityPlaceholder')"
                class="min-w-0 w-full h-11 rounded-full bg-white border border-border-warm px-5 text-sm"
              />
              <input
                v-model="shipping.zip"
                type="text"
                required
                :placeholder="t('cart.zipPlaceholder')"
                class="min-w-0 w-full h-11 rounded-full bg-white border border-border-warm px-5 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            class="w-full rounded-full bg-terracotta hover:bg-terracotta-dark text-cream py-3.5 text-sm font-semibold transition-colors cursor-pointer"
          >
            {{ t('cart.placeOrder') }} &mdash; ${{ (subtotal + 9).toFixed(2) }}
          </button>
        </form>

        <!-- Order Summary -->
        <aside class="lg:col-span-5 rounded-2xl bg-sand p-4 sm:p-6 border border-border-warm space-y-4 h-fit">
          <h2 class="font-display text-2xl">{{ t('cart.orderSummary') }}</h2>
          <div class="space-y-3 divide-y divide-border-warm">
            <div v-for="item in cartItems" :key="item.lineKey" class="pt-3 first:pt-0 flex items-center gap-3">
              <div class="w-14 h-14 rounded-lg overflow-hidden bg-cream shrink-0">
                <PlantArt :art="item.art" :alt="item.name" />
              </div>
              <div class="min-w-0 flex-1 text-xs">
                <p class="font-semibold truncate">{{ item.name }} &times; {{ item.qty }}</p>
                <p class="text-forest/65">{{ item.variantLabel }}</p>
              </div>
              <span class="text-xs font-semibold">${{ (item.price * item.qty).toFixed(2) }}</span>
            </div>
            <div v-if="freeGiftUnlocked" class="pt-3 flex items-center justify-between text-xs text-sage-text">
              <span>{{ freeGiftRule.giftItem.name }}</span>
              <span class="font-semibold">{{ t('cart.freeLabel') }}</span>
            </div>
          </div>

          <div v-if="christmasDelivery || giftNote.message" class="rounded-xl bg-cream p-3 text-xs space-y-1">
            <p v-if="christmasDelivery" class="font-medium">{{ t('cart.christmasTitle') }} (12/21 – 12/24)</p>
            <p v-if="giftNote.message" class="text-forest/75">
              {{ t('cart.giftNotePrefix') }} ({{ giftNote.to || t('cart.giftToPlaceholder').replace(':', '') }}): &ldquo;{{ giftNote.message }}&rdquo;
            </p>
          </div>

          <div class="pt-3 border-t border-border-warm text-xs space-y-1.5">
            <div class="flex justify-between">
              <span>{{ t('cart.subtotal') }} (${{ preDiscountSubtotal.toFixed(2) }})</span>
              <span>${{ subtotal.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between">
              <span>{{ t('cart.nurseryShipping') }}</span>
              <span>$9.00</span>
            </div>
            <div class="flex justify-between text-base font-semibold pt-2 border-t border-border-warm">
              <span>{{ t('cart.total') }}</span>
              <span>${{ (subtotal + 9).toFixed(2) }}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </main>
</template>
