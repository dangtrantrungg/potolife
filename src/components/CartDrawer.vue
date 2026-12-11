<script setup>
import { computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useShopStore } from '@/stores/shop'
import { useI18n } from '@/composables/useI18n'
import { cartUpsells, freeGiftRule } from '@/data/cartData'
import PlantArt from './PlantArt.vue'

const route = useRoute()
const shopStore = useShopStore()
const { t, tr } = useI18n()
const {
  cartDrawerOpen,
  cartItems,
  cartCount,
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

const progressPercent = computed(() => {
  const eligible = freeGiftEligibleSubtotal?.value ?? preDiscountSubtotal.value
  return Math.min(100, Math.round((eligible / freeGiftRule.threshold) * 100))
})

function itemHref(item) {
  return item.linkTo || (item.slug ? `/products/${item.slug}` : '/collections/all-plants')
}

function closeDrawer() {
  cartDrawerOpen.value = false
}

function handleKeydown(e) {
  if (e.key === 'Escape' && cartDrawerOpen.value) closeDrawer()
}

watch(
  () => route.fullPath,
  () => {
    if (cartDrawerOpen.value) closeDrawer()
  },
)

function lockBodyScroll(lock) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return
  if (lock) {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
    document.body.style.paddingRight = ''
  }
}

watch(cartDrawerOpen, (open) => {
  lockBodyScroll(open)
})

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  lockBodyScroll(false)
})
</script>

<template>
  <Transition name="cart-drawer" :duration="{ enter: 360, leave: 260 }">
    <div
      v-show="cartDrawerOpen"
      class="fixed inset-0 z-50 flex justify-end bg-forest/45"
      @click.self="closeDrawer"
    >
      <aside
        class="cart-drawer-panel w-full max-w-lg bg-cream text-forest h-full flex flex-col shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Cart"
      >
        <!-- Drawer Header -->
        <div class="px-5 py-4 border-b border-border-warm flex items-center justify-between">
          <div class="flex items-center gap-2">
            <h2 class="font-display text-2xl">{{ t('cart.yourCart') }}</h2>
            <span class="rounded-full bg-sand px-2.5 py-0.5 text-xs font-semibold">{{ cartCount }}</span>
          </div>
          <button
            type="button"
            aria-label="Close cart"
            class="w-8 h-8 rounded-full hover:bg-sand flex items-center justify-center text-xl cursor-pointer transition-colors"
            @click="closeDrawer"
          >
            &times;
          </button>
        </div>

        <!-- Free Gift Threshold Bar -->
        <div class="px-5 py-3 bg-sand/70 border-b border-border-warm">
          <div class="flex items-center justify-between text-[12px] font-semibold tracking-wider uppercase mb-1.5">
            <span>{{ t('cart.freeGiftTitle') }}</span>
            <span class="text-berry">{{ progressPercent }}%</span>
          </div>
          <div class="h-1.5 w-full rounded-full bg-border-warm overflow-hidden mb-1.5">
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

        <!-- Scrollable Body -->
        <div class="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          <!-- Empty State -->
          <div v-if="!cartItems.length" class="py-12 text-center space-y-4">
            <p class="font-display text-2xl text-forest">{{ t('cart.emptyTitle') }}</p>
            <p class="text-sm font-light text-forest/70">
              {{ t('cart.emptySub') }}
            </p>
            <RouterLink
              to="/collections/all-plants"
              class="inline-block rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-7 py-2.5 text-xs font-semibold tracking-wide transition-colors"
              @click="closeDrawer"
            >
              {{ t('cart.shopAll') }}
            </RouterLink>
          </div>

          <!-- Cart Items -->
          <div v-else class="space-y-4">
            <div
              v-for="item in cartItems"
              :key="item.lineKey"
              class="flex gap-3.5 pb-4 border-b border-border-warm"
            >
              <RouterLink
                :to="itemHref(item)"
                class="w-20 h-20 rounded-xl overflow-hidden bg-sand shrink-0 block"
                @click="closeDrawer"
              >
                <PlantArt :art="item.art" :alt="item.name" />
              </RouterLink>

              <div class="flex-1 min-w-0">
                <div class="flex items-start justify-between gap-2">
                  <RouterLink
                    :to="itemHref(item)"
                    class="text-sm font-medium text-forest hover:text-terracotta-dark leading-snug"
                    @click="closeDrawer"
                  >
                    {{ item.name }}
                  </RouterLink>
                  <button
                    type="button"
                    class="text-[12px] text-forest/55 hover:text-berry underline cursor-pointer shrink-0"
                    @click="shopStore.removeFromCart(item.lineKey)"
                  >
                    {{ t('cart.remove') }}
                  </button>
                </div>

                <p class="text-xs text-forest/65 mt-0.5">{{ item.variantLabel }}</p>

                <div class="flex flex-wrap items-center justify-between gap-2 mt-2.5">
                  <!-- Quantity Stepper -->
                  <div class="inline-flex items-center rounded-full border border-border-warm bg-white h-7">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      class="w-7 h-full text-sm hover:bg-sand rounded-l-full cursor-pointer"
                      @click="shopStore.updateQuantity(item.lineKey, -1)"
                    >
                      &minus;
                    </button>
                    <span class="px-2.5 text-xs font-semibold">{{ item.qty }}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      class="w-7 h-full text-sm hover:bg-sand rounded-r-full cursor-pointer"
                      @click="shopStore.updateQuantity(item.lineKey, 1)"
                    >
                      +
                    </button>
                  </div>

                  <!-- Price + Compare -->
                  <div class="text-right text-xs">
                    <span v-if="item.compareAt" class="text-forest/45 line-through mr-1.5">
                      ${{ (item.compareAt * item.qty).toFixed(2) }}
                    </span>
                    <span class="font-semibold text-forest">
                      ${{ (item.price * item.qty).toFixed(2) }}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Auto-Added Free Tote Bag -->
            <div
              v-if="freeGiftUnlocked"
              class="flex items-center gap-3 rounded-xl bg-sage/45 border border-sage p-3"
            >
              <div class="w-14 h-14 rounded-lg overflow-hidden shrink-0">
                <PlantArt :art="freeGiftRule.giftItem.art" :alt="freeGiftRule.giftItem.name" />
              </div>
              <div class="flex-1 min-w-0">
                <span class="inline-block rounded px-1.5 py-0.5 text-[11px] font-semibold bg-berry text-cream mb-0.5">
                  {{ tr(freeGiftRule.giftItem.badge) }}
                </span>
                <p class="text-xs font-medium text-forest">{{ freeGiftRule.giftItem.name }}</p>
              </div>
              <div class="text-right text-xs">
                <span class="block line-through text-forest/45">${{ freeGiftRule.giftItem.compareAt.toFixed(2) }}</span>
                <span class="font-semibold text-sage-text">{{ t('cart.freeLabel') }}</span>
              </div>
            </div>
          </div>

          <!-- Upsells: Goes Great With -->
          <div class="pt-1">
            <p class="text-xs font-semibold text-forest mb-2.5">{{ t('cart.goesGreatWith') }}</p>
            <div class="flex overflow-x-auto no-scrollbar gap-2.5 sm:grid sm:grid-cols-3">
              <div
                v-for="up in cartUpsells"
                :key="up.id"
                class="w-36 shrink-0 sm:w-auto rounded-xl bg-sand p-2 flex flex-col justify-between gap-2"
              >
                <div class="aspect-square rounded-lg overflow-hidden bg-cream/60">
                  <PlantArt :art="up.art" :alt="up.name" />
                </div>
                <p class="text-[12px] font-medium leading-tight text-forest line-clamp-2">{{ up.name }}</p>
                <div class="flex items-center justify-between">
                  <span class="text-[12px] font-semibold">${{ up.price.toFixed(2) }}</span>
                  <button
                    type="button"
                    :aria-label="`Add ${up.name}`"
                    class="w-6 h-6 rounded-full bg-forest text-cream hover:bg-terracotta-dark text-xs font-bold flex items-center justify-center cursor-pointer transition-colors"
                    @click="shopStore.addToCart(up, { size: 'One Size', potStyle: up.category, potColor: 'Standard', price: up.price })"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Christmas Delivery & Gift Options -->
          <div v-if="cartItems.length" class="space-y-3 pt-2 border-t border-border-warm">
            <label class="flex items-center justify-between gap-3 rounded-xl bg-sand/60 p-3 cursor-pointer">
              <div>
                <p class="text-xs font-semibold text-forest">{{ t('cart.christmasTitle') }}</p>
                <p class="text-[12px] text-forest/70">{{ t('cart.christmasSub') }}</p>
              </div>
              <input v-model="christmasDelivery" type="checkbox" class="h-4 w-4 accent-forest cursor-pointer" />
            </label>

            <div>
              <button
                type="button"
                class="text-xs font-medium text-forest underline underline-offset-4 hover:text-terracotta-dark cursor-pointer"
                @click="giftOptionsOpen = !giftOptionsOpen"
              >
                {{ giftOptionsOpen ? t('cart.hideGift') : t('cart.addGift') }}
              </button>

              <div v-if="giftOptionsOpen" class="mt-3 rounded-xl bg-sand/70 p-3.5 space-y-2.5">
                <p class="text-[12px] font-semibold text-forest/75">
                  {{ t('cart.giftCardTitle') }}
                </p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    v-model="giftNote.to"
                    type="text"
                    :placeholder="t('cart.giftToPlaceholder')"
                    class="rounded-lg bg-white border border-border-warm px-3 py-1.5 text-xs focus:outline-none focus:border-forest/40"
                  />
                  <input
                    v-model="giftNote.from"
                    type="text"
                    :placeholder="t('cart.giftFromPlaceholder')"
                    class="rounded-lg bg-white border border-border-warm px-3 py-1.5 text-xs focus:outline-none focus:border-forest/40"
                  />
                </div>
                <textarea
                  v-model="giftNote.message"
                  rows="2"
                  :placeholder="t('cart.giftMessagePlaceholder')"
                  class="w-full rounded-lg bg-white border border-border-warm px-3 py-1.5 text-xs focus:outline-none focus:border-forest/40"
                />
                <label class="flex items-center gap-2 text-[12px] text-forest/80 cursor-pointer">
                  <input v-model="giftNote.emailPreview" type="checkbox" class="accent-forest" />
                  <span>{{ t('cart.giftEmailPreview') }}</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        <!-- Drawer Footer -->
        <div v-if="cartItems.length" class="px-5 py-4 bg-linen border-t border-border-warm space-y-3">
          <div class="flex items-baseline justify-between">
            <span class="text-sm font-medium">{{ t('cart.subtotal') }}</span>
            <div class="text-right">
              <span v-if="totalSavings > 0" class="text-xs line-through text-forest/45 mr-2">
                ${{ preDiscountSubtotal.toFixed(2) }}
              </span>
              <span class="text-base font-semibold">${{ subtotal.toFixed(2) }}</span>
            </div>
          </div>
          <p class="text-[12px] text-forest/65">{{ t('cart.taxShipping') }}</p>
          <div class="grid grid-cols-2 gap-2.5">
            <RouterLink
              to="/cart"
              class="rounded-full border border-forest/35 py-2.5 text-center text-xs font-semibold hover:bg-sand transition-colors"
              @click="closeDrawer"
            >
              {{ t('cart.viewCart') }}
            </RouterLink>
            <RouterLink
              to="/checkout"
              class="rounded-full bg-terracotta hover:bg-terracotta-dark text-cream py-2.5 text-center text-xs font-semibold transition-colors"
              @click="closeDrawer"
            >
              {{ t('cart.checkout') }}
            </RouterLink>
          </div>
        </div>
      </aside>
    </div>
  </Transition>
</template>
