<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useShopStore } from '@/stores/shop'
import { useI18n } from '@/composables/useI18n'
import { catalogProducts } from '@/data/catalogData'
import PlantArt from '@/components/PlantArt.vue'
import ProductCard from '@/components/ProductCard.vue'

const route = useRoute()
const router = useRouter()
const shopStore = useShopStore()
const { t } = useI18n()
const { user, isLoggedIn, mockOrders, wishlistIds } = storeToRefs(shopStore)

const VALID_TABS = ['overview', 'orders', 'wishlist', 'profile']
const activeTab = ref('overview')
const expandedOrderId = ref(null)

function toggleOrderDetails(orderId) {
  expandedOrderId.value = expandedOrderId.value === orderId ? null : orderId
}

function orderStatusLabel(status) {
  if (status === 'Delivered') return t('auth.statusDelivered')
  if (status === 'Confirmed') return t('auth.statusConfirmed')
  return status
}

function paymentMethodLabel(method) {
  if (method === 'card') return t('cart.payCard')
  if (method === 'ewallet') return t('cart.payWallet')
  return t('cart.payCod')
}

const profileForm = ref({
  name: '',
  phone: '',
  address: '',
})

const firstName = computed(() => user.value?.name?.trim().split(/\s+/)[0] || 'Friend')

const userInitials = computed(() => {
  const parts = (user.value?.name || 'PL').trim().split(/\s+/)
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('')
})

const savedPlants = computed(() =>
  catalogProducts.filter((p) => wishlistIds.value.includes(p.id)),
)

const tabs = computed(() => [
  { id: 'overview', label: t('auth.accountNavOverview') },
  { id: 'orders', label: t('auth.accountNavOrders'), count: mockOrders.value.length },
  { id: 'wishlist', label: t('auth.accountNavWishlist'), count: savedPlants.value.length },
  { id: 'profile', label: t('auth.accountNavProfile') },
])

function selectTab(tabId) {
  activeTab.value = tabId
  router.replace({ path: '/account', query: tabId === 'overview' ? {} : { tab: tabId } })
}

function handleSaveProfile() {
  if (shopStore.updateProfile(profileForm.value)) {
    shopStore.showToast(t('auth.profileUpdated'))
  } else {
    shopStore.showToast(t('auth.profileInvalid'))
  }
}

function handleSignOut() {
  shopStore.logout()
  router.push('/')
}

watch(
  isLoggedIn,
  (loggedIn) => {
    if (!loggedIn) {
      router.replace({ path: '/account/login', query: { redirect: route.fullPath } })
    }
  },
  { immediate: true },
)

watch(
  user,
  (u) => {
    if (!u) return
    profileForm.value = {
      name: u.name || '',
      phone: u.phone || '',
      address: u.address || '',
    }
  },
  { immediate: true },
)

watch(
  () => route.query.tab,
  (qTab) => {
    activeTab.value = VALID_TABS.includes(qTab) ? qTab : 'overview'
  },
  { immediate: true },
)
</script>

<template>
  <main v-if="isLoggedIn && user" class="bg-cream text-forest min-h-screen py-8 sm:py-12">
    <div class="mx-auto max-w-[1180px] px-4 sm:px-8 lg:px-10 space-y-8">
      <!-- Member Hero Banner -->
      <section class="rounded-[24px] bg-sand border border-border-warm p-5 sm:p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div class="flex items-start sm:items-center gap-4 sm:gap-5 min-w-0">
          <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-forest text-cream font-display text-xl sm:text-2xl flex items-center justify-center shrink-0 shadow-xs">
            {{ userInitials }}
          </div>
          <div class="space-y-1 min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <span class="inline-block rounded-full bg-sage px-3 py-0.5 text-[11px] sm:text-xs font-semibold text-sage-text">
                {{ user.tier === 'Seedling Member' ? t('auth.tierSeedling') : t('auth.tierMember') }}
              </span>
              <span
                v-if="user.verified"
                class="inline-flex items-center gap-1 rounded-full bg-cream border border-border-warm px-2.5 py-0.5 text-[11px] font-medium text-forest"
              >
                &check; {{ t('auth.verifiedBadge') }}
              </span>
            </div>
            <h1 class="font-display font-normal text-2xl sm:text-4xl text-forest truncate">
              {{ t('auth.welcomeBack') }}, {{ firstName }}
            </h1>
            <p class="text-xs sm:text-sm font-light text-forest/75 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span class="truncate">{{ user.email }}</span>
              <span v-if="user.phone">&middot; {{ user.phone }}</span>
              <span v-if="user.memberSince">&middot; {{ t('auth.memberSince') }} {{ user.memberSince }}</span>
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
          <div class="rounded-2xl bg-cream px-5 py-2.5 text-center border border-border-warm">
            <p class="text-[11px] uppercase tracking-wider text-forest/60">Garden Club</p>
            <p class="font-display text-2xl text-terracotta-dark leading-tight">{{ user.rootsPoints }} Roots</p>
          </div>
          <button
            type="button"
            class="rounded-full border border-forest/35 px-5 py-2.5 text-xs font-semibold hover:bg-forest hover:text-cream transition-colors cursor-pointer"
            @click="handleSignOut"
          >
            {{ t('auth.signOut') }}
          </button>
        </div>
      </section>

      <!-- Account Section Tabs -->
      <nav
        class="flex items-center gap-2 sm:gap-6 border-b border-border-warm overflow-x-auto no-scrollbar"
        aria-label="Account sections"
      >
        <button
          v-for="tab in tabs"
          :key="tab.id"
          type="button"
          class="pb-3 px-1 text-sm font-medium border-b-2 whitespace-nowrap flex items-center gap-2 transition-colors cursor-pointer"
          :class="
            activeTab === tab.id
              ? 'border-forest text-forest'
              : 'border-transparent text-forest/55 hover:text-forest'
          "
          @click="selectTab(tab.id)"
        >
          <span>{{ tab.label }}</span>
          <span
            v-if="tab.count !== undefined"
            class="rounded-full bg-sand px-2 py-0.5 text-[11px] font-semibold text-forest/75 tabular-nums"
          >
            {{ tab.count }}
          </span>
        </button>
      </nav>

      <!-- Tab Content -->
      <Transition name="view-switch" mode="out-in">
        <!-- OVERVIEW TAB -->
        <section v-if="activeTab === 'overview'" key="overview" class="space-y-8">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              type="button"
              class="text-left rounded-2xl bg-sand/65 border border-border-warm p-5 hover:border-forest/40 transition-colors cursor-pointer"
              @click="selectTab('orders')"
            >
              <p class="text-xs uppercase tracking-wider text-forest/60">{{ t('auth.ordersCountLabel') }}</p>
              <p class="font-display text-3xl text-forest mt-1">{{ mockOrders.length }}</p>
            </button>
            <button
              type="button"
              class="text-left rounded-2xl bg-sand/65 border border-border-warm p-5 hover:border-forest/40 transition-colors cursor-pointer"
              @click="selectTab('wishlist')"
            >
              <p class="text-xs uppercase tracking-wider text-forest/60">{{ t('auth.wishlistCountLabel') }}</p>
              <p class="font-display text-3xl text-forest mt-1">{{ savedPlants.length }}</p>
            </button>
            <RouterLink
              to="/garden-club"
              class="block rounded-2xl bg-sand/65 border border-border-warm p-5 hover:border-forest/40 transition-colors"
            >
              <p class="text-xs uppercase tracking-wider text-forest/60">{{ t('auth.rootsBalanceLabel') }}</p>
              <p class="font-display text-3xl text-terracotta-dark mt-1">{{ user.rootsPoints }}</p>
            </RouterLink>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div class="lg:col-span-7 rounded-2xl bg-sand/60 border border-border-warm p-5 sm:p-6 space-y-4">
              <div class="flex items-center justify-between gap-2">
                <h2 class="font-display text-2xl">{{ t('auth.orderHistory') }}</h2>
                <button
                  type="button"
                  class="text-xs underline underline-offset-4 text-forest/75 hover:text-terracotta-dark cursor-pointer"
                  @click="selectTab('orders')"
                >
                  {{ t('home.viewAll') }}
                </button>
              </div>
              <div class="divide-y divide-border-warm">
                <div
                  v-for="order in mockOrders"
                  :key="order.id"
                  class="py-3.5 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-2 text-sm"
                >
                  <div>
                    <p class="font-semibold">#{{ order.id }}</p>
                    <p class="text-xs text-forest/65">
                      {{ order.date }} &middot; {{ order.itemsCount }} {{ t('auth.itemsWord') }}
                    </p>
                  </div>
                  <div class="text-right">
                    <span class="inline-block rounded-full bg-sage/60 px-2.5 py-0.5 text-[12px] font-medium text-sage-text">
                      {{ orderStatusLabel(order.status) }}
                    </span>
                    <p class="font-semibold mt-1">${{ order.total.toFixed(2) }}</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="lg:col-span-5 rounded-2xl bg-sand/60 border border-border-warm p-5 sm:p-6 space-y-4">
              <h2 class="font-display text-2xl">{{ t('auth.shortcuts') }}</h2>
              <div class="flex flex-col gap-2.5 text-sm">
                <button
                  type="button"
                  class="rounded-xl bg-cream border border-border-warm px-4 py-3 flex items-center justify-between hover:border-forest transition-colors cursor-pointer text-left"
                  @click="selectTab('profile')"
                >
                  <span>{{ t('auth.profileTitle') }}</span>
                  <span>&rsaquo;</span>
                </button>
                <RouterLink
                  to="/subscriptions"
                  class="rounded-xl bg-cream border border-border-warm px-4 py-3 flex items-center justify-between hover:border-forest transition-colors"
                >
                  <span>{{ t('auth.manageSubs') }}</span>
                  <span>&rsaquo;</span>
                </RouterLink>
                <RouterLink
                  to="/collections/all-plants"
                  class="rounded-xl bg-cream border border-border-warm px-4 py-3 flex items-center justify-between hover:border-forest transition-colors"
                >
                  <span>{{ t('nav.shopAllPlants') }}</span>
                  <span>&rsaquo;</span>
                </RouterLink>
              </div>
            </div>
          </div>
        </section>

        <!-- ORDERS TAB -->
        <section v-else-if="activeTab === 'orders'" key="orders" class="rounded-2xl bg-sand/60 border border-border-warm p-5 sm:p-8 space-y-5">
          <h2 class="font-display text-2xl sm:text-3xl">{{ t('auth.orderHistory') }}</h2>
          <div class="divide-y divide-border-warm">
            <div
              v-for="order in mockOrders"
              :key="order.id"
              class="py-4 first:pt-0 last:pb-0 space-y-3 text-sm"
            >
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p class="font-semibold text-base">#{{ order.id }}</p>
                  <p class="text-xs text-forest/65 mt-0.5">
                    {{ order.date }} &middot; {{ order.itemsCount }} {{ t('auth.itemsWord') }}
                  </p>
                </div>
                <div class="flex items-center gap-4">
                  <div class="text-right">
                    <span class="inline-block rounded-full bg-sage/60 px-3 py-0.5 text-xs font-medium text-sage-text">
                      {{ orderStatusLabel(order.status) }}
                    </span>
                    <p class="font-semibold text-base mt-1">${{ order.total.toFixed(2) }}</p>
                  </div>
                  <button
                    v-if="order.items?.length"
                    type="button"
                    class="rounded-full border border-forest/30 hover:bg-forest hover:text-cream px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                    @click="toggleOrderDetails(order.id)"
                  >
                    {{ expandedOrderId === order.id ? t('auth.hideDetails') : t('auth.viewDetails') }}
                  </button>
                </div>
              </div>

              <!-- Expandable Order Items & Delivery Info -->
              <div
                v-if="expandedOrderId === order.id && order.items?.length"
                class="rounded-xl bg-cream border border-border-warm p-4 space-y-3 text-xs"
              >
                <div class="divide-y divide-border-warm">
                  <div
                    v-for="(item, iIdx) in order.items"
                    :key="`${order.id}-${iIdx}`"
                    class="py-2 first:pt-0 last:pb-0 flex items-center gap-3"
                  >
                    <div class="w-11 h-11 rounded-lg overflow-hidden bg-sand shrink-0">
                      <PlantArt :art="item.art || 'monstera'" :alt="item.name" />
                    </div>
                    <div class="min-w-0 flex-1">
                      <p class="font-semibold text-forest truncate">{{ item.name }} &times; {{ item.qty }}</p>
                      <p class="text-forest/65">{{ item.variantLabel }}</p>
                    </div>
                    <span class="font-semibold text-forest">
                      {{ item.price === 0 ? t('cart.freeLabel') : `$${(item.price * item.qty).toFixed(2)}` }}
                    </span>
                  </div>
                </div>
                <div class="pt-2 border-t border-border-warm flex flex-wrap justify-between gap-2 text-forest/70">
                  <span v-if="order.shippingAddress">
                    <strong class="text-forest">{{ t('auth.defaultAddress') }}:</strong> {{ order.shippingAddress }}
                  </span>
                  <span v-if="order.paymentMethod">
                    <strong class="text-forest">{{ t('cart.paymentMethod') }}:</strong> {{ paymentMethodLabel(order.paymentMethod) }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- WISHLIST TAB -->
        <section v-else-if="activeTab === 'wishlist'" key="wishlist" class="space-y-6">
          <div v-if="!savedPlants.length" class="rounded-2xl bg-sand p-10 text-center space-y-3">
            <p class="font-display text-2xl">{{ t('auth.emptyWishlist') }}</p>
            <RouterLink
              to="/collections/all-plants"
              class="inline-block rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-7 py-2.5 text-xs font-semibold transition-colors"
            >
              {{ t('nav.shopAllPlants') }}
            </RouterLink>
          </div>
          <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
            <ProductCard v-for="plant in savedPlants" :key="plant.id" :product="plant" />
          </div>
        </section>

        <!-- PROFILE TAB -->
        <section v-else key="profile" class="max-w-2xl rounded-2xl bg-sand/60 border border-border-warm p-5 sm:p-8 space-y-6">
          <div>
            <h2 class="font-display text-2xl sm:text-3xl">{{ t('auth.profileTitle') }}</h2>
            <p class="text-xs sm:text-sm font-light text-forest/70 mt-1">{{ user.email }}</p>
          </div>

          <form class="space-y-4" @submit.prevent="handleSaveProfile">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label class="block">
                <span class="text-xs font-medium text-forest/80 block mb-1.5">{{ t('auth.fullName') }}</span>
                <input
                  v-model="profileForm.name"
                  type="text"
                  required
                  class="w-full h-11 rounded-full bg-white border border-border-warm px-4 text-sm focus:outline-none focus:border-forest"
                />
              </label>

              <label class="block">
                <span class="text-xs font-medium text-forest/80 block mb-1.5">{{ t('auth.phone') }}</span>
                <input
                  v-model="profileForm.phone"
                  type="tel"
                  :placeholder="t('auth.phonePlaceholder')"
                  class="w-full h-11 rounded-full bg-white border border-border-warm px-4 text-sm focus:outline-none focus:border-forest"
                />
              </label>
            </div>

            <label class="block">
              <span class="text-xs font-medium text-forest/80 block mb-1.5">{{ t('auth.defaultAddress') }}</span>
              <input
                v-model="profileForm.address"
                type="text"
                :placeholder="t('auth.addressPlaceholder')"
                class="w-full h-11 rounded-full bg-white border border-border-warm px-4 text-sm focus:outline-none focus:border-forest"
              />
            </label>

            <button
              type="submit"
              class="rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-8 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              {{ t('auth.saveChanges') }}
            </button>
          </form>
        </section>
      </Transition>
    </div>
  </main>
</template>
