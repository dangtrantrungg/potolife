<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useShopStore } from '@/stores/shop'
import { useI18n } from '@/composables/useI18n'
import { announcements, navItems, megaMenuByTab } from '@/data/homeData'
import { catalogProducts } from '@/data/catalogData'
import { collectionRouteForLabel } from '@/utils/collectionRoute'
import PlantArt from './PlantArt.vue'
import LanguageToggle from './LanguageToggle.vue'
import AccountMenuDropdown from './AccountMenuDropdown.vue'

const route = useRoute()
const router = useRouter()
const shopStore = useShopStore()
const { t, tr } = useI18n()
const { cartCount, searchQuery, user, isLoggedIn } = storeToRefs(shopStore)

const accountLabel = computed(() =>
  isLoggedIn.value ? (user.value?.name || '').trim().split(/\s+/)[0] || t('nav.account') : t('nav.account'),
)

const loginLink = computed(() => {
  const current = route.fullPath
  if (!current || current === '/' || current.startsWith('/account/login')) {
    return '/account/login'
  }
  return { path: '/account/login', query: { redirect: current } }
})

function handleMobileSignOut() {
  mobileMenuOpen.value = false
  shopStore.logout()
  if (route.path.startsWith('/account')) {
    router.push('/')
  }
}

function navLabel(item) {
  const map = {
    holiday: 'nav.holiday',
    plants: 'nav.plants',
    gifts: 'nav.gifts',
    subscriptions: 'nav.subscriptions',
    corporate: 'nav.corporate',
    'garden-club': 'nav.gardenClub',
  }
  return map[item.id] ? t(map[item.id]) : item.label
}

const activeAnnouncement = ref(0)
const activeMegaTab = ref(null)
const mobileMenuOpen = ref(false)
const mobileSearchOpen = ref(false)
const searchFocused = ref(false)
const isScrolled = ref(false)

let tickerTimer = null
let closeMegaTimer = null
let searchBlurTimer = null

function handleSearchFocus() {
  if (searchBlurTimer) clearTimeout(searchBlurTimer)
  searchFocused.value = true
}

function handleSearchBlur() {
  if (searchBlurTimer) clearTimeout(searchBlurTimer)
  searchBlurTimer = setTimeout(() => {
    searchFocused.value = false
  }, 150)
}

function handleQuickAddFromSearch(item) {
  shopStore.addToCart(item)
  shopStore.cartDrawerOpen = true
  searchFocused.value = false
  mobileSearchOpen.value = false
}

function submitSearch() {
  const q = searchQuery.value.trim()
  searchFocused.value = false
  mobileMenuOpen.value = false
  mobileSearchOpen.value = false
  router.push(q ? { path: '/collections/all-plants', query: { q } } : '/collections/all-plants')
}

const allSearchMatches = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return []
  return catalogProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.botanicalName.toLowerCase().includes(q) ||
      (p.aka && p.aka.toLowerCase().includes(q)) ||
      p.slug.replace(/-/g, ' ').includes(q) ||
      p.art.replace(/-/g, ' ').includes(q),
  )
})

const searchResults = computed(() => allSearchMatches.value.slice(0, 5))

const currentMega = computed(() => (activeMegaTab.value ? megaMenuByTab[activeMegaTab.value] : null))

function openMega(id) {
  if (closeMegaTimer) clearTimeout(closeMegaTimer)
  activeMegaTab.value = megaMenuByTab[id] ? id : null
}

function scheduleCloseMega() {
  closeMegaTimer = setTimeout(() => {
    activeMegaTab.value = null
  }, 140)
}

function handleScroll() {
  isScrolled.value = window.scrollY > 24
}

watch(
  () => route.fullPath,
  () => {
    mobileMenuOpen.value = false
    mobileSearchOpen.value = false
    activeMegaTab.value = null
    searchFocused.value = false
  },
)

onMounted(() => {
  tickerTimer = setInterval(() => {
    activeAnnouncement.value = (activeAnnouncement.value + 1) % announcements.length
  }, 4500)
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  if (tickerTimer) clearInterval(tickerTimer)
  if (closeMegaTimer) clearTimeout(closeMegaTimer)
  if (searchBlurTimer) clearTimeout(searchBlurTimer)
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header class="sticky top-0 z-40 transition-shadow duration-300" :class="isScrolled ? 'shadow-md' : ''">
    <!-- Announcement Bar -->
    <div class="bg-forest text-cream min-h-10 py-2 px-3 sm:px-4 flex items-center justify-center relative overflow-hidden">
      <Transition
        mode="out-in"
        enter-active-class="transition duration-400 ease-out"
        enter-from-class="opacity-0 translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-250 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <p :key="activeAnnouncement" class="text-[11px] sm:text-[14px] font-medium tracking-[0.05em] leading-snug text-center">
          {{ t('announcements')[activeAnnouncement] }}
        </p>
      </Transition>
    </div>

    <!-- Main Header -->
    <div class="bg-cream border-b border-border-warm relative" @mouseleave="scheduleCloseMega">
      <div class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10">
        <!-- Tier 1: Branding, Search, Account & Cart -->
        <div class="h-16 sm:h-[68px] flex items-center justify-between gap-2 sm:gap-4">
          <!-- Mobile Menu Button -->
          <button
            type="button"
            class="lg:hidden p-2 -ml-2 text-forest hover:opacity-70 transition-opacity shrink-0"
            aria-label="Open navigation menu"
            :aria-expanded="mobileMenuOpen"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
              <path v-if="!mobileMenuOpen" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
              <path v-else stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <!-- Wordmark -->
          <RouterLink
            to="/"
            class="font-display font-normal text-xl sm:text-[28px] lg:text-[30px] tracking-[0.14em] sm:tracking-[0.18em] text-forest uppercase whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
          >
            POTOLIFE
          </RouterLink>

          <!-- Pill Search Bar -->
          <div class="hidden md:block flex-1 min-w-0 max-w-md mx-2 lg:mx-4 relative">
            <form class="relative flex items-center" @submit.prevent="submitSearch">
              <input
                v-model="searchQuery"
                type="search"
                :placeholder="t('nav.searchPlaceholder')"
                aria-label="Search"
                class="w-full h-10 rounded-full bg-search border border-border-warm pl-5 pr-11 text-sm text-forest placeholder:text-forest/50 focus:outline-none focus:border-forest/40 transition-colors"
                @focus="handleSearchFocus"
                @blur="handleSearchBlur"
              />
              <button
                type="submit"
                aria-label="Submit search"
                class="absolute right-3.5 text-forest/65 hover:text-forest cursor-pointer"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="7" />
                  <path stroke-linecap="round" d="m20 20-3.5-3.5" />
                </svg>
              </button>
            </form>

            <!-- Live Search Results -->
            <div
              v-if="searchFocused && searchQuery.trim()"
              class="absolute left-0 right-0 top-12 rounded-2xl bg-cream border border-border-warm shadow-lg p-2 z-50"
            >
              <template v-if="searchResults.length">
                <div
                  v-for="item in searchResults"
                  :key="item.id"
                  class="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-sand transition-colors text-left"
                >
                  <RouterLink
                    :to="`/products/${item.slug}`"
                    class="flex items-center gap-3 min-w-0 flex-1"
                    @click="searchFocused = false"
                  >
                    <div class="w-10 h-10 rounded-lg overflow-hidden shrink-0">
                      <PlantArt :art="item.art" :alt="item.name" />
                    </div>
                    <div class="min-w-0 flex-1">
                      <p class="text-sm font-medium text-forest truncate">{{ item.name }}</p>
                      <p class="text-xs text-forest/70">
                        {{ t('product.from') }} ${{ (item.fromPrice ?? item.price).toFixed(2) }}
                      </p>
                    </div>
                  </RouterLink>
                  <button
                    type="button"
                    class="text-[12px] font-semibold text-terracotta-dark hover:text-forest px-2 cursor-pointer"
                    @mousedown.prevent="handleQuickAddFromSearch(item)"
                  >
                    {{ t('product.add') }}
                  </button>
                </div>

                <button
                  type="button"
                  class="mt-1 w-full rounded-xl border-t border-border-warm pt-2.5 pb-1.5 px-3 text-xs font-semibold text-forest hover:text-terracotta-dark flex items-center justify-between cursor-pointer transition-colors"
                  @mousedown.prevent="submitSearch"
                >
                  <span>{{ t('nav.viewAllResults') }} ({{ allSearchMatches.length }})</span>
                  <span>&rarr;</span>
                </button>
              </template>

              <p v-else class="px-3 py-4 text-center text-xs text-forest/65">
                {{ t('nav.noSearchResults') }} &ldquo;{{ searchQuery.trim() }}&rdquo;
              </p>
            </div>
          </div>

          <!-- Mobile Search, Language Toggle, Account & Cart -->
          <div class="flex items-center gap-2 sm:gap-4 lg:gap-5 text-[12px] font-medium text-forest shrink-0">
            <button
              type="button"
              :aria-label="t('nav.searchMobile')"
              :aria-expanded="mobileSearchOpen"
              class="md:hidden p-1.5 text-forest hover:opacity-70 transition-opacity cursor-pointer"
              @click="mobileSearchOpen = !mobileSearchOpen; mobileMenuOpen = false"
            >
              <svg class="w-4.5 h-4.5" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" />
                <path stroke-linecap="round" d="m20 20-3.5-3.5" />
              </svg>
            </button>

            <LanguageToggle />

            <AccountMenuDropdown @open="activeMegaTab = null" />

            <button
              type="button"
              :aria-label="t('nav.cart')"
              class="inline-flex items-center gap-1.5 relative uppercase tracking-[0.14em] whitespace-nowrap hover:opacity-70 transition-opacity cursor-pointer"
              @click="shopStore.cartDrawerOpen = true"
            >
              <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
                <path d="M6 8h12l1 12H5L6 8Z" />
                <path stroke-linecap="round" d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
              <span class="hidden sm:inline md:hidden lg:inline">{{ t('nav.cart') }}</span>
              <span
                class="inline-flex items-center justify-center min-w-4 h-4 px-1 rounded-full text-[11px] font-semibold tracking-normal transition-transform duration-200"
                :class="cartCount > 0 ? 'bg-berry text-cream scale-105' : 'bg-sand text-forest'"
              >
                {{ cartCount }}
              </span>
            </button>
          </div>
        </div>

        <!-- Tier 2: Primary Desktop Nav -->
        <nav class="hidden lg:flex items-center justify-center gap-5 xl:gap-8 pb-3 pt-1" aria-label="Primary navigation">
          <RouterLink
            v-for="item in navItems"
            :key="item.id"
            :to="collectionRouteForLabel(item.label)"
            class="text-[12px] font-medium tracking-[0.14em] uppercase whitespace-nowrap pb-1.5 border-b-2 transition-colors duration-200 flex items-center gap-1"
            :class="[
              item.highlight ? 'text-berry-nav' : 'text-forest',
              activeMegaTab === item.id ? 'border-forest' : 'border-transparent hover:border-forest/40',
            ]"
            @mouseenter="openMega(item.id)"
            @focus="openMega(item.id)"
            @click="activeMegaTab = null"
          >
            <span>{{ navLabel(item) }}</span>
            <svg v-if="item.hasMenu" class="w-3 h-3 opacity-70" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6" />
            </svg>
          </RouterLink>
        </nav>
      </div>

      <!-- Full-Width Animated Mega Menu -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-1.5"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-1.5"
      >
        <div
          v-if="currentMega"
          class="hidden lg:block absolute left-0 right-0 top-full bg-cream border-b border-border-warm shadow-lg z-50"
          @mouseenter="openMega(activeMegaTab)"
        >
          <div class="mx-auto max-w-[1360px] px-10 py-8">
            <div class="grid grid-cols-12 gap-8">
              <!-- Left 3 Link Columns -->
              <div class="col-span-7 grid grid-cols-3 gap-6">
                <div v-for="col in currentMega.columns" :key="col.heading">
                  <p class="text-[12px] font-semibold tracking-[0.14em] text-forest/60 uppercase mb-3">
                    {{ tr(col.heading) }}
                  </p>
                  <ul class="space-y-2">
                    <li v-for="link in col.links" :key="link">
                      <RouterLink
                        :to="collectionRouteForLabel(link)"
                        class="text-sm text-forest hover:text-terracotta-dark transition-colors"
                        @click="activeMegaTab = null"
                      >
                        {{ tr(link) }}
                      </RouterLink>
                    </li>
                  </ul>
                </div>
              </div>

              <!-- Right 2x2 Visual Tiles -->
              <div class="col-span-5 grid grid-cols-2 gap-4">
                <RouterLink
                  v-for="tile in currentMega.tiles"
                  :key="tile.title"
                  :to="collectionRouteForLabel(tile.title)"
                  class="group relative rounded-xl overflow-hidden bg-sand aspect-[16/10] flex items-end p-3"
                  @click="activeMegaTab = null"
                >
                  <div class="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                    <PlantArt :art="tile.art" :alt="tr(tile.title)" />
                  </div>
                  <div class="absolute inset-0 bg-gradient-to-t from-forest/65 via-forest/15 to-transparent" />
                  <span
                    v-if="tile.badge"
                    class="absolute top-2.5 left-2.5 rounded px-2 py-0.5 text-[11px] font-semibold bg-berry text-cream"
                  >
                    {{ tr(tile.badge) }}
                  </span>
                  <span class="relative text-xs font-semibold text-cream tracking-wide flex items-center gap-1">
                    {{ tr(tile.title) }} <span class="transition-transform group-hover:translate-x-1">&rsaquo;</span>
                  </span>
                </RouterLink>
              </div>
            </div>

            <!-- Mega Menu Bottom Bar -->
            <div class="mt-6 pt-4 border-t border-border-warm flex items-center justify-between text-xs text-forest">
              <div class="flex items-center gap-6 font-medium">
                <RouterLink to="/collections/all-plants" class="hover:text-terracotta-dark transition-colors" @click="activeMegaTab = null">
                  {{ t('nav.shopAllPlants') }} &rarr;
                </RouterLink>
                <RouterLink to="/collections/plant-gifts" class="hover:text-terracotta-dark transition-colors" @click="activeMegaTab = null">
                  {{ t('nav.bundleSave') }}
                </RouterLink>
                <RouterLink to="/collections/best-sellers" class="hover:text-terracotta-dark transition-colors" @click="activeMegaTab = null">
                  {{ t('nav.bestSellers') }}
                </RouterLink>
              </div>
              <RouterLink
                to="/plant-quiz"
                class="font-medium text-forest/80 hover:text-berry transition-colors"
                @click="activeMegaTab = null"
              >
                {{ t('nav.quizPrompt') }} <span class="underline">{{ t('nav.takeQuizLink') }}</span>
              </RouterLink>
            </div>
          </div>
        </div>
      </Transition>

      <!-- Mobile Quick Search Bar (< md) -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-1.5"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-1.5"
      >
        <div v-if="mobileSearchOpen" class="md:hidden border-t border-border-warm bg-cream px-4 py-3 space-y-2">
          <form class="relative flex items-center" @submit.prevent="submitSearch">
            <input
              v-model="searchQuery"
              type="search"
              :placeholder="t('nav.searchMobile')"
              class="w-full h-10 rounded-full bg-search border border-border-warm pl-4 pr-10 text-sm text-forest focus:outline-none focus:border-forest/40"
            />
            <button
              type="submit"
              aria-label="Submit search"
              class="absolute right-3.5 text-forest/70 hover:text-forest cursor-pointer"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" />
                <path stroke-linecap="round" d="m20 20-3.5-3.5" />
              </svg>
            </button>
          </form>

          <div v-if="searchQuery.trim()" class="rounded-xl bg-sand/70 border border-border-warm p-2 space-y-1">
            <template v-if="searchResults.length">
              <div
                v-for="item in searchResults"
                :key="`m-${item.id}`"
                class="flex items-center gap-2.5 p-1.5 rounded-lg hover:bg-cream transition-colors"
              >
                <RouterLink
                  :to="`/products/${item.slug}`"
                  class="flex items-center gap-2.5 min-w-0 flex-1"
                  @click="mobileSearchOpen = false"
                >
                  <div class="w-9 h-9 rounded-lg overflow-hidden shrink-0">
                    <PlantArt :art="item.art" :alt="item.name" />
                  </div>
                  <div class="min-w-0 flex-1">
                    <p class="text-xs font-medium text-forest truncate">{{ item.name }}</p>
                    <p class="text-[11px] text-forest/70">
                      {{ t('product.from') }} ${{ (item.fromPrice ?? item.price).toFixed(2) }}
                    </p>
                  </div>
                </RouterLink>
                <button
                  type="button"
                  class="text-[11px] font-semibold text-terracotta-dark px-2 py-1 cursor-pointer"
                  @click="handleQuickAddFromSearch(item)"
                >
                  {{ t('product.add') }}
                </button>
              </div>
              <button
                type="button"
                class="w-full pt-1.5 pb-0.5 px-2 text-xs font-semibold text-forest flex items-center justify-between cursor-pointer"
                @click="submitSearch"
              >
                <span>{{ t('nav.viewAllResults') }} ({{ allSearchMatches.length }})</span>
                <span>&rarr;</span>
              </button>
            </template>
            <p v-else class="py-2 text-center text-xs text-forest/65">
              {{ t('nav.noSearchResults') }} &ldquo;{{ searchQuery.trim() }}&rdquo;
            </p>
          </div>
        </div>
      </Transition>

      <!-- Mobile Slide Drawer -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div v-if="mobileMenuOpen" class="lg:hidden border-t border-border-warm bg-cream px-4 py-4 space-y-3 max-h-[calc(100vh-7rem)] overflow-y-auto">
          <form class="relative flex items-center" @submit.prevent="submitSearch">
            <input
              v-model="searchQuery"
              type="search"
              :placeholder="t('nav.searchMobile')"
              class="w-full h-10 rounded-full bg-search border border-border-warm pl-4 pr-10 text-sm text-forest focus:outline-none focus:border-forest/40"
            />
            <button
              type="submit"
              aria-label="Submit search"
              class="absolute right-3.5 text-forest/70 hover:text-forest cursor-pointer"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" />
                <path stroke-linecap="round" d="m20 20-3.5-3.5" />
              </svg>
            </button>
          </form>
          <div class="flex flex-col space-y-2">
            <RouterLink
              v-for="item in navItems"
              :key="item.id"
              :to="collectionRouteForLabel(item.label)"
              class="py-1.5 text-xs font-medium tracking-[0.14em] uppercase border-b border-border-warm/60"
              :class="item.highlight ? 'text-berry-nav' : 'text-forest'"
              @click="mobileMenuOpen = false"
            >
              {{ navLabel(item) }}
            </RouterLink>
            <template v-if="isLoggedIn">
              <RouterLink
                to="/account"
                class="py-1.5 text-xs font-medium tracking-[0.14em] uppercase border-b border-border-warm/60 text-forest"
                @click="mobileMenuOpen = false"
              >
                {{ t('nav.accountDetails') }} ({{ accountLabel }})
              </RouterLink>
              <RouterLink
                to="/account?tab=orders"
                class="py-1.5 text-xs font-medium tracking-[0.14em] uppercase border-b border-border-warm/60 text-forest"
                @click="mobileMenuOpen = false"
              >
                {{ t('nav.myOrders') }}
              </RouterLink>
              <button
                type="button"
                class="py-1.5 text-left text-xs font-medium tracking-[0.14em] uppercase text-berry cursor-pointer"
                @click="handleMobileSignOut"
              >
                {{ t('auth.signOut') }}
              </button>
            </template>
            <RouterLink
              v-else
              :to="loginLink"
              class="py-1.5 text-xs font-medium tracking-[0.14em] uppercase text-forest"
              @click="mobileMenuOpen = false"
            >
              {{ t('nav.accountSignIn') }}
            </RouterLink>
          </div>
        </div>
      </Transition>
    </div>
  </header>
</template>
