<script setup>
import { ref, computed, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useShopStore } from '@/stores/shop'
import { useI18n } from '@/composables/useI18n'
import { freeGiftRule } from '@/data/cartData'
import PlantArt from '@/components/PlantArt.vue'

const shopStore = useShopStore()
const { t } = useI18n()
const {
  user,
  cartItems,
  subtotal,
  totalSavings,
  appliedPromoCode,
  promoPercent,
  promoDiscount,
  shippingFee,
  preDiscountSubtotal,
  freeGiftUnlocked,
  christmasDelivery,
  giftNote,
} = storeToRefs(shopStore)

const orderPlaced = ref(false)
const placedOrderId = ref('POTO-2026-8412')
const promoInput = ref('')
const paymentMethod = ref('cod')
const shipping = ref({ fullName: '', phone: '', email: '', address: '', city: '', zip: '' })

const paymentOptions = computed(() => [
  { id: 'cod', label: t('cart.payCod'), desc: t('cart.payCodSub') },
  { id: 'card', label: t('cart.payCard'), desc: t('cart.payCardSub') },
  { id: 'ewallet', label: t('cart.payWallet'), desc: t('cart.payWalletSub') },
])

const orderTotal = computed(() =>
  Math.max(
    0,
    Number(((subtotal?.value ?? 0) - (promoDiscount?.value ?? 0) + (shippingFee?.value ?? 9)).toFixed(2)),
  ),
)

watch(
  user,
  (u) => {
    if (!u) return
    if (!shipping.value.fullName && u.name) shipping.value.fullName = u.name
    if (!shipping.value.phone && u.phone) shipping.value.phone = u.phone
    if (!shipping.value.email && u.email) shipping.value.email = u.email
    if (!shipping.value.address && u.address) shipping.value.address = u.address
  },
  { immediate: true },
)

function handleApplyPromo(codeArg = null) {
  const target = typeof codeArg === 'string' ? codeArg : promoInput.value
  if (shopStore.applyPromoCode(target)) {
    promoInput.value = ''
  }
}

function placeMockOrder() {
  const fullAddress = [shipping.value.address, shipping.value.city, shipping.value.zip]
    .map((s) => s.trim())
    .filter(Boolean)
    .join(', ')
  const order = shopStore.placeOrder({
    paymentMethod: paymentMethod.value,
    shippingAddress: fullAddress,
  })
  placedOrderId.value = order.id
  orderPlaced.value = true
}
</script>

<template>
  <main class="bg-cream text-forest min-h-screen py-12">
    <div class="mx-auto max-w-[1120px] px-4 sm:px-8">
      <!-- Confirmation State -->
      <div v-if="orderPlaced" class="max-w-lg mx-auto rounded-2xl bg-sand p-8 sm:p-10 text-center space-y-4 border border-border-warm">
        <span class="inline-block rounded-full bg-sage px-3 py-1 text-xs font-semibold text-sage-text">
          {{ t('cart.orderConfirmed') }}
        </span>
        <h1 class="font-display text-3xl sm:text-4xl">
          {{ t('cart.thankYou') }}, {{ shipping.fullName || 'Plant Friend' }}!
        </h1>
        <p class="text-sm font-light text-forest/80 leading-relaxed">
          {{ t('cart.orderConfirmedBodyPrefix') }}
          <strong>#{{ placedOrderId }}</strong>
          {{ t('cart.orderConfirmedBodySuffix') }}
        </p>
        <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
          <RouterLink
            to="/account?tab=orders"
            class="rounded-full border border-forest/35 hover:bg-forest hover:text-cream px-7 py-3 text-xs font-semibold transition-colors"
          >
            {{ t('cart.viewOrderHistory') }}
          </RouterLink>
          <RouterLink
            to="/collections/all-plants"
            class="rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-8 py-3 text-xs font-semibold transition-colors"
          >
            {{ t('cart.continueBrowsing') }}
          </RouterLink>
        </div>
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
            <RouterLink to="/cart" class="text-xs underline whitespace-nowrap hover:text-terracotta-dark">
              {{ t('cart.backToCart') }}
            </RouterLink>
          </div>

          <!-- Shipping Details -->
          <div class="rounded-2xl bg-sand/55 border border-border-warm p-4 sm:p-6 space-y-4">
            <h2 class="text-sm font-semibold text-forest">{{ t('cart.shippingDetails') }}</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                v-model="shipping.fullName"
                type="text"
                required
                :placeholder="t('cart.fullNamePlaceholder')"
                class="min-w-0 w-full h-11 rounded-full bg-white border border-border-warm px-5 text-sm focus:outline-none focus:border-forest"
              />
              <input
                v-model="shipping.phone"
                type="tel"
                required
                :placeholder="t('cart.phonePlaceholder')"
                class="min-w-0 w-full h-11 rounded-full bg-white border border-border-warm px-5 text-sm focus:outline-none focus:border-forest"
              />
            </div>
            <input
              v-model="shipping.email"
              type="email"
              required
              :placeholder="t('cart.emailPlaceholder')"
              class="w-full h-11 rounded-full bg-white border border-border-warm px-5 text-sm focus:outline-none focus:border-forest"
            />
            <input
              v-model="shipping.address"
              type="text"
              required
              :placeholder="t('cart.addressPlaceholder')"
              class="w-full h-11 rounded-full bg-white border border-border-warm px-5 text-sm focus:outline-none focus:border-forest"
            />
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                v-model="shipping.city"
                type="text"
                required
                :placeholder="t('cart.cityPlaceholder')"
                class="min-w-0 w-full h-11 rounded-full bg-white border border-border-warm px-5 text-sm focus:outline-none focus:border-forest"
              />
              <input
                v-model="shipping.zip"
                type="text"
                required
                :placeholder="t('cart.zipPlaceholder')"
                class="min-w-0 w-full h-11 rounded-full bg-white border border-border-warm px-5 text-sm focus:outline-none focus:border-forest"
              />
            </div>
          </div>

          <!-- Payment Method (Mock Selector) -->
          <div class="rounded-2xl bg-sand/55 border border-border-warm p-4 sm:p-6 space-y-3">
            <h2 class="text-sm font-semibold text-forest">{{ t('cart.paymentMethod') }}</h2>
            <div class="space-y-2">
              <label
                v-for="opt in paymentOptions"
                :key="opt.id"
                class="flex items-start gap-3 rounded-xl border p-3.5 cursor-pointer transition-colors"
                :class="
                  paymentMethod === opt.id
                    ? 'bg-cream border-forest'
                    : 'bg-white/75 border-border-warm hover:border-forest/40'
                "
              >
                <input
                  v-model="paymentMethod"
                  type="radio"
                  name="paymentMethod"
                  :value="opt.id"
                  class="mt-0.5 accent-forest"
                />
                <div class="text-xs">
                  <p class="font-semibold text-forest">{{ opt.label }}</p>
                  <p class="text-forest/65 mt-0.5">{{ opt.desc }}</p>
                </div>
              </label>
            </div>
          </div>

          <button
            type="submit"
            class="w-full rounded-full bg-terracotta hover:bg-terracotta-dark text-cream py-3.5 text-sm font-semibold transition-colors cursor-pointer"
          >
            {{ t('cart.placeOrder') }} &mdash; ${{ orderTotal.toFixed(2) }}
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

          <!-- Promo Code Box -->
          <div class="pt-3 border-t border-border-warm space-y-2">
            <div class="flex items-center gap-2">
              <input
                v-model="promoInput"
                type="text"
                :placeholder="t('cart.promoPlaceholder')"
                class="flex-1 min-w-0 h-9.5 rounded-full bg-white border border-border-warm px-4 text-xs uppercase placeholder:normal-case focus:outline-none focus:border-forest"
                @keydown.enter.prevent="handleApplyPromo()"
              />
              <button
                type="button"
                class="h-9.5 rounded-full bg-forest hover:bg-terracotta-dark text-cream px-4 text-xs font-semibold transition-colors cursor-pointer shrink-0"
                @click="handleApplyPromo()"
              >
                {{ t('cart.promoApply') }}
              </button>
            </div>

            <div v-if="appliedPromoCode" class="flex items-center justify-between rounded-full bg-sage/55 px-3.5 py-1.5 text-xs text-sage-text">
              <span class="font-semibold">&#10003; {{ appliedPromoCode }} (&minus;{{ promoPercent }}%)</span>
              <button
                type="button"
                class="underline hover:text-berry cursor-pointer"
                @click="shopStore.removePromoCode()"
              >
                {{ t('cart.remove') }}
              </button>
            </div>
            <div v-else class="flex flex-wrap items-center gap-1.5 text-[11px] text-forest/65">
              <span>{{ t('cart.promoTry') }}:</span>
              <button
                v-for="code in ['WELCOME10', 'POTO15']"
                :key="code"
                type="button"
                class="rounded-full bg-cream border border-border-warm px-2.5 py-0.5 font-semibold text-forest hover:border-forest cursor-pointer"
                @click="handleApplyPromo(code)"
              >
                {{ code }}
              </button>
            </div>
          </div>

          <div v-if="christmasDelivery || giftNote.message || giftNote.to || giftNote.from" class="rounded-xl bg-cream p-3 text-xs space-y-1">
            <p v-if="christmasDelivery" class="font-medium">{{ t('cart.christmasTitle') }} (12/21 – 12/24)</p>
            <p v-if="giftNote.message || giftNote.to || giftNote.from" class="text-forest/75">
              {{ t('cart.giftNotePrefix') }}
              <span v-if="giftNote.to">({{ giftNote.to }})</span>:
              &ldquo;{{ giftNote.message || '...' }}&rdquo;
              <span v-if="giftNote.from" class="opacity-75">&mdash; {{ giftNote.from }}</span>
            </p>
          </div>

          <div class="pt-3 border-t border-border-warm text-xs space-y-1.5">
            <div class="flex justify-between">
              <span>{{ t('cart.subtotal') }}</span>
              <span>
                <span v-if="totalSavings > 0" class="line-through text-forest/45 mr-1.5">
                  ${{ preDiscountSubtotal.toFixed(2) }}
                </span>
                <span class="font-medium">${{ subtotal.toFixed(2) }}</span>
              </span>
            </div>
            <div v-if="promoDiscount > 0" class="flex justify-between text-sage-text font-medium">
              <span>{{ t('cart.promoDiscountLabel') }} ({{ appliedPromoCode }})</span>
              <span>&minus;${{ promoDiscount.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between">
              <span>{{ t('cart.nurseryShipping') }}</span>
              <span :class="shippingFee === 0 ? 'font-semibold text-sage-text' : ''">
                {{ shippingFee === 0 ? t('cart.freeShipping') : `$${shippingFee.toFixed(2)}` }}
              </span>
            </div>
            <div class="flex justify-between text-base font-semibold pt-2 border-t border-border-warm">
              <span>{{ t('cart.total') }}</span>
              <span>${{ orderTotal.toFixed(2) }}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </main>
</template>
