<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useCatalogStore } from '@/stores/catalog'
import { useShopStore } from '@/stores/shop'
import { useI18n } from '@/composables/useI18n'
import { PLP_PAGE_SIZE, plpViewModes } from '@/data/catalogData'
import PlantArt from '@/components/PlantArt.vue'
import ProductCard from '@/components/ProductCard.vue'
import CollectionFilters from '@/components/CollectionFilters.vue'

const route = useRoute()
const router = useRouter()
const catalogStore = useCatalogStore()
const shopStore = useShopStore()
const { t } = useI18n()
const {
  sortOptions,
  activeCollectionSlug,
  collectionExists,
  activeCollection,
  searchFilter,
  selectedFilters,
  sortBy,
  viewMode,
  collectionCounts,
  sortedProducts,
  visibleProducts,
  hasMore,
  activeFilterChips,
} = storeToRefs(catalogStore)

const mobileFiltersOpen = ref(false)
const openFaqIdx = ref(0)
const sortMenuOpen = ref(false)
const sortMenuRef = ref(null)
const debouncedSearchKey = ref('')
let searchKeyTimer = null

const popularCollections = computed(() => [
  {
    to: '/collections/best-sellers',
    title: t('catalog.collections.best-sellers.title'),
    art: 'monstera',
  },
  {
    to: '/collections/pet-friendly',
    title: t('catalog.collections.pet-friendly.title'),
    art: 'orchid-white',
  },
  {
    to: '/subscriptions',
    title: t('pages.subTitle'),
    art: 'unboxing',
  },
  {
    to: '/collections/plant-gifts',
    title: t('catalog.collections.plant-gifts.title'),
    art: 'pearl-pot',
  },
])

const currentViewCols = computed(
  () => plpViewModes.find((m) => m.id === viewMode.value)?.colsClass || plpViewModes[1].colsClass,
)

const activeFilterTotal = computed(
  () => activeFilterChips.value.length + (searchFilter.value.trim() ? 1 : 0),
)

const progressPercent = computed(() => {
  if (!sortedProducts.value.length) return 0
  return Math.min(100, Math.round((visibleProducts.value.length / sortedProducts.value.length) * 100))
})

const isValidCollection = computed(() => collectionExists?.value !== false)

watch(
  searchFilter,
  (val) => {
    if (searchKeyTimer) clearTimeout(searchKeyTimer)
    const next = (val || '').trim().toLowerCase()
    if (!next) {
      debouncedSearchKey.value = ''
      return
    }
    searchKeyTimer = setTimeout(() => {
      debouncedSearchKey.value = next
    }, 220)
  },
  { immediate: true },
)

const gridTransitionKey = computed(() => {
  const filterKey = JSON.stringify(selectedFilters.value)
  return `${activeCollectionSlug.value}|${viewMode.value}|${sortBy.value}|${debouncedSearchKey.value}|${filterKey}`
})

function clearAllAndQuery() {
  catalogStore.clearFilters()
  shopStore.searchQuery = ''
  if (Object.keys(route.query).length > 0) {
    router.replace({ path: route.path })
  }
}

function selectSort(value) {
  sortBy.value = value
  sortMenuOpen.value = false
}

function handleDocumentClick(e) {
  if (sortMenuOpen.value && sortMenuRef.value && !sortMenuRef.value.contains(e.target)) {
    sortMenuOpen.value = false
  }
}

function handleKeydown(e) {
  if (e.key === 'Escape') {
    if (sortMenuOpen.value) sortMenuOpen.value = false
    if (mobileFiltersOpen.value) mobileFiltersOpen.value = false
  }
}

watch(mobileFiltersOpen, (open) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = open ? 'hidden' : ''
})

watch(
  () => [route.name, route.params.slug, route.fullPath],
  ([routeName, slug]) => {
    if (routeName && routeName !== 'collection') return
    if (typeof catalogStore.applyRouteState === 'function') {
      catalogStore.applyRouteState({ slug, query: route.query })
    } else {
      catalogStore.setCollection(slug)
      searchFilter.value = typeof route.query.q === 'string' ? route.query.q : ''
    }
    mobileFiltersOpen.value = false
  },
  { immediate: true },
)

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  document.addEventListener('click', handleDocumentClick)
})
onUnmounted(() => {
  if (searchKeyTimer) clearTimeout(searchKeyTimer)
  window.removeEventListener('keydown', handleKeydown)
  document.removeEventListener('click', handleDocumentClick)
  if (typeof document !== 'undefined') document.body.style.overflow = ''
})
</script>

<template>
  <!-- Unknown Collection 404 Fallback -->
  <main v-if="!isValidCollection" class="bg-cream text-forest min-h-[70vh] flex items-center justify-center px-6 py-16 text-center">
    <div class="max-w-md space-y-4">
      <span class="text-xs font-semibold tracking-[0.18em] uppercase text-terracotta-dark">404</span>
      <h1 class="font-display font-normal text-4xl">{{ t('catalog.collectionNotFoundTitle') }}</h1>
      <p class="text-sm font-light text-forest/75">{{ t('catalog.collectionNotFoundBody') }}</p>
      <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
        <RouterLink
          to="/collections/all-plants"
          class="rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-7 py-2.5 text-xs font-semibold transition-colors"
        >
          {{ t('nav.shopAllPlants') }}
        </RouterLink>
        <RouterLink
          to="/"
          class="rounded-full border border-forest/35 px-7 py-2.5 text-xs font-semibold hover:bg-forest hover:text-cream transition-colors"
        >
          {{ t('pages.backHome') }}
        </RouterLink>
      </div>
    </div>
  </main>

  <main v-else class="bg-cream text-forest min-h-screen">
    <!-- Full-Bleed Vibrant Collection Hero (Lively Root Style) -->
    <section class="relative h-52 sm:h-68 lg:h-76 overflow-hidden bg-forest flex items-end">
      <div class="absolute inset-0">
        <PlantArt :art="activeCollection.art" :alt="activeCollection.title" />
      </div>
      <div class="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-black/10" />
      <div class="relative z-10 w-full mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 pb-6 sm:pb-9 text-cream">
        <h1 class="font-display font-normal text-3xl sm:text-5xl lg:text-[54px] leading-tight drop-shadow-xs">
          {{ t(`catalog.collections.${activeCollection.slug}.title`) }}
        </h1>
        <p class="mt-1.5 max-w-xl text-sm sm:text-base font-light text-cream/90">
          {{ t(`catalog.collections.${activeCollection.slug}.subtitle`) }}
        </p>
      </div>
    </section>

    <!-- Main 2-Column Content (Sticky Left Sidebar + Product Grid) -->
    <div class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-9 lg:py-12">
      <div class="grid grid-cols-1 lg:grid-cols-[225px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)] gap-8 xl:gap-10 items-start">
        <!-- Desktop Sticky Filter Sidebar (~20% Lively Root Width, offset below 152px sticky header) -->
        <aside class="hidden lg:block lg:sticky lg:top-[172px] lg:max-h-[calc(100vh-188px)] lg:overflow-y-auto no-scrollbar pr-2 pb-6">
          <CollectionFilters @clear-all="clearAllAndQuery" />
        </aside>

        <!-- Product Grid Column -->
        <section class="min-w-0">
          <!-- Clean Lively Root Top Toolbar -->
          <div class="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-border-warm">
            <div class="flex items-center gap-3">
              <!-- Mobile Filter Drawer Trigger -->
              <button
                type="button"
                class="lg:hidden inline-flex items-center gap-2 rounded-full border border-forest/35 bg-white px-4 py-1.5 text-xs font-semibold text-forest hover:bg-forest hover:text-cream transition-colors cursor-pointer"
                @click="mobileFiltersOpen = true"
              >
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                  <path stroke-linecap="round" d="M4 6h16M7 12h10M10 18h4" />
                </svg>
                <span>{{ t('catalog.filters') }}</span>
                <span
                  v-if="activeFilterTotal"
                  class="inline-flex items-center justify-center min-w-4.5 h-4.5 px-1 rounded-full bg-terracotta text-cream text-[10px]"
                >
                  {{ activeFilterTotal }}
                </span>
              </button>

              <p class="text-sm font-medium text-forest">
                {{ sortedProducts.length }} {{ t('catalog.productsCount') }}
              </p>
            </div>

            <!-- Sort Dropdown + 3 Bare View Icons -->
            <div class="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-3">

              <!-- Lively Root-Style Borderless Custom Sort Dropdown -->
              <div ref="sortMenuRef" class="relative">
                <button
                  type="button"
                  aria-haspopup="listbox"
                  :aria-expanded="sortMenuOpen"
                  class="inline-flex items-center gap-2 py-1.5 px-1 sm:px-2 text-sm font-medium text-forest hover:text-terracotta-dark transition-colors cursor-pointer"
                  @click.stop="sortMenuOpen = !sortMenuOpen"
                >
                  <span>{{ t(`catalog.sort.${sortBy}`) }}</span>
                  <svg
                    class="w-3.5 h-3.5 text-forest/70 transition-transform duration-200"
                    :class="sortMenuOpen ? 'rotate-180' : ''"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                <Transition
                  enter-active-class="transition duration-150 ease-out"
                  enter-from-class="opacity-0 translate-y-1 scale-98"
                  enter-to-class="opacity-100 translate-y-0 scale-100"
                  leave-active-class="transition duration-100 ease-in"
                  leave-from-class="opacity-100 translate-y-0 scale-100"
                  leave-to-class="opacity-0 translate-y-1 scale-98"
                >
                  <ul
                    v-if="sortMenuOpen"
                    role="listbox"
                    class="absolute left-0 sm:left-auto sm:right-0 mt-2 w-52 sm:w-56 max-w-[calc(100vw-2rem)] rounded-2xl bg-cream border border-border-warm shadow-xl py-1.5 z-30"
                  >
                    <li v-for="opt in sortOptions" :key="opt.value">
                      <button
                        type="button"
                        role="option"
                        :aria-selected="sortBy === opt.value"
                        class="w-full px-4 py-2 text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer"
                        :class="
                          sortBy === opt.value
                            ? 'bg-sand/80 font-semibold text-forest'
                            : 'text-forest/80 hover:bg-sand/50 hover:text-forest'
                        "
                        @click="selectSort(opt.value)"
                      >
                        <span>{{ t(`catalog.sort.${opt.value}`) }}</span>
                        <span v-if="sortBy === opt.value" class="text-terracotta-dark font-bold">&check;</span>
                      </button>
                    </li>
                  </ul>
                </Transition>
              </div>

              <!-- Hairline Divider + Lively Root Bare 3-Icon View Switcher -->
              <div class="flex items-center gap-2.5 sm:gap-3 pl-3 border-l border-border-warm">
                <button
                  type="button"
                  :aria-label="t('catalog.viewModes.large')"
                  :title="t('catalog.viewModes.large')"
                  class="p-0.5 transition-all duration-200 cursor-pointer"
                  :class="viewMode === 'large' ? 'text-forest scale-110' : 'text-forest/22 hover:text-forest/65'"
                  @click="viewMode = 'large'"
                >
                  <svg class="w-4 h-4 fill-current" viewBox="0 0 16 16">
                    <rect x="1.5" y="1.5" width="13" height="13" rx="1" />
                  </svg>
                </button>
                <button
                  type="button"
                  :aria-label="t('catalog.viewModes.small')"
                  :title="t('catalog.viewModes.small')"
                  class="p-0.5 transition-all duration-200 cursor-pointer"
                  :class="viewMode === 'small' ? 'text-forest scale-110' : 'text-forest/22 hover:text-forest/65'"
                  @click="viewMode = 'small'"
                >
                  <svg class="w-4 h-4 fill-current" viewBox="0 0 16 16">
                    <rect x="1.5" y="1.5" width="5.5" height="5.5" rx="0.8" />
                    <rect x="9" y="1.5" width="5.5" height="5.5" rx="0.8" />
                    <rect x="1.5" y="9" width="5.5" height="5.5" rx="0.8" />
                    <rect x="9" y="9" width="5.5" height="5.5" rx="0.8" />
                  </svg>
                </button>
                <button
                  type="button"
                  :aria-label="t('catalog.viewModes.list')"
                  :title="t('catalog.viewModes.list')"
                  class="p-0.5 transition-all duration-200 cursor-pointer"
                  :class="viewMode === 'list' ? 'text-forest scale-110' : 'text-forest/22 hover:text-forest/65'"
                  @click="viewMode = 'list'"
                >
                  <svg class="w-4 h-4 fill-current" viewBox="0 0 16 16">
                    <rect x="1.5" y="2" width="13" height="2.4" rx="0.8" />
                    <rect x="1.5" y="6.8" width="13" height="2.4" rx="0.8" />
                    <rect x="1.5" y="11.6" width="13" height="2.4" rx="0.8" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <!-- Animated Empty State & Product Grid / List Switcher -->
          <Transition name="view-switch" mode="out-in">
            <div v-if="!visibleProducts.length" key="empty" class="rounded-2xl bg-sand p-12 text-center space-y-3">
              <p class="font-display text-2xl">{{ t('catalog.noMatchTitle') }}</p>
              <p class="text-sm font-light text-forest/75">
                {{ t('catalog.noMatchBody') }} {{ collectionCounts[activeCollection.slug] ?? collectionCounts['all-plants'] }} {{ t('catalog.plantsWord') }}.
              </p>
              <button
                type="button"
                class="rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-7 py-2.5 text-xs font-semibold cursor-pointer transition-colors"
                @click="clearAllAndQuery"
              >
                {{ t('catalog.clearAllFilters') }}
              </button>
            </div>

            <div
              v-else
              :key="gridTransitionKey"
              class="grid gap-3 sm:gap-5"
              :class="currentViewCols"
            >
              <ProductCard
                v-for="(product, idx) in visibleProducts"
                :key="product.id"
                :product="product"
                :layout="viewMode === 'list' ? 'list' : 'grid'"
                :class="idx >= PLP_PAGE_SIZE ? 'animate-card-enter' : ''"
              />
            </div>
          </Transition>

          <!-- Centered Lively Root-Style Show More Pagination -->
          <div v-if="visibleProducts.length" class="mt-12 flex flex-col items-center gap-3">
            <div class="w-48 h-1 rounded-full bg-border-warm overflow-hidden">
              <div
                class="h-full rounded-full bg-terracotta transition-all duration-300"
                :style="{ width: `${progressPercent}%` }"
              />
            </div>
            <p class="text-xs text-forest/65">
              {{ t('catalog.showing') }} {{ visibleProducts.length }} {{ t('catalog.of') }} {{ sortedProducts.length }} {{ t('catalog.productsCount') }}
            </p>
            <div v-if="hasMore" class="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                class="rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-9 py-2.5 text-xs sm:text-sm font-semibold transition-all hover:-translate-y-0.5 cursor-pointer shadow-xs"
                @click="catalogStore.showMore()"
              >
                {{ t('catalog.showMore') }}
              </button>
              <button
                type="button"
                class="rounded-full border border-forest/30 hover:bg-forest hover:text-cream px-6 py-2.5 text-xs sm:text-sm font-medium text-forest transition-colors cursor-pointer"
                @click="catalogStore.showAll()"
              >
                {{ t('catalog.viewAllCount') }} ({{ sortedProducts.length }})
              </button>
            </div>
          </div>
        </section>
      </div>

      <!-- Below-the-Grid: Popular Collections 4-Card Row (Lively Root style) -->
      <section class="mt-16 pt-12 border-t border-border-warm">
        <h2 class="font-display font-normal text-3xl sm:text-[36px] text-forest text-center mb-8">
          {{ t('catalog.popularCollections') }}
        </h2>
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          <RouterLink
            v-for="item in popularCollections"
            :key="item.to"
            :to="item.to"
            class="group block text-center"
          >
            <div class="aspect-square rounded-2xl overflow-hidden bg-sand mb-3 shadow-xs">
              <div class="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
                <PlantArt :art="item.art" :alt="item.title" />
              </div>
            </div>
            <span class="text-sm font-medium text-forest group-hover:text-terracotta-dark transition-colors">
              {{ item.title }}
            </span>
          </RouterLink>
        </div>
      </section>

      <!-- Below-the-Grid: Compact Plant Quiz Callout -->
      <section class="mt-14 rounded-2xl bg-sand border border-border-warm p-7 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="space-y-1.5 text-center md:text-left max-w-xl">
          <span class="text-[11px] font-semibold tracking-[0.18em] uppercase text-terracotta-dark">
            {{ t('catalog.quizCalloutEyebrow') }}
          </span>
          <h2 class="font-display font-normal text-2xl sm:text-3xl text-forest">
            {{ t('catalog.quizCalloutTitle') }}
          </h2>
          <p class="text-sm font-light text-forest/75">
            {{ t('catalog.quizCalloutBody') }}
          </p>
        </div>
        <RouterLink
          to="/plant-quiz"
          class="rounded-full bg-forest hover:bg-terracotta-dark text-cream px-8 py-3 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          {{ t('catalog.quizCalloutBtn') }}
        </RouterLink>
      </section>

      <!-- Below-the-Grid: Collection Buying Guide & Interactive Care FAQ -->
      <section class="mt-14 pt-10 border-t border-border-warm max-w-3xl mx-auto">
        <div class="text-center space-y-2 mb-8">
          <h2 class="font-display font-normal text-3xl text-forest">
            {{ t('catalog.guideTitle') }}
          </h2>
          <p class="text-sm font-light text-forest/75">
            {{ t('catalog.guideSubtitle') }}
          </p>
        </div>

        <div class="divide-y divide-border-warm rounded-2xl bg-sand/60 border border-border-warm px-4 sm:px-6 py-2">
          <div v-for="(faq, idx) in t('catalog.faqs')" :key="faq.q" class="py-4">
            <button
              type="button"
              :aria-expanded="openFaqIdx === idx"
              class="w-full flex items-center justify-between gap-4 text-left text-sm sm:text-base font-medium text-forest hover:text-terracotta-dark transition-colors cursor-pointer"
              @click="openFaqIdx = openFaqIdx === idx ? -1 : idx"
            >
              <span>{{ faq.q }}</span>
              <span class="text-lg leading-none shrink-0">{{ openFaqIdx === idx ? '−' : '+' }}</span>
            </button>
            <p v-show="openFaqIdx === idx" class="mt-2.5 text-sm font-light text-forest/80 leading-relaxed">
              {{ faq.a }}
            </p>
          </div>
        </div>
      </section>
    </div>

    <!-- Mobile Slide-Over Filter Drawer -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-250 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="mobileFiltersOpen"
          class="fixed inset-0 z-50 lg:hidden bg-forest/55 backdrop-blur-xs flex"
          role="dialog"
          aria-modal="true"
          :aria-label="t('catalog.filters')"
          @click.self="mobileFiltersOpen = false"
        >
          <aside class="w-full max-w-sm bg-cream text-forest h-full flex flex-col shadow-2xl">
            <div class="px-5 py-4 border-b border-border-warm flex items-center justify-between">
              <span class="font-display text-2xl">{{ t('catalog.filters') }}</span>
              <button
                type="button"
                aria-label="Close filters"
                class="w-8 h-8 rounded-full hover:bg-sand flex items-center justify-center text-xl cursor-pointer"
                @click="mobileFiltersOpen = false"
              >
                &times;
              </button>
            </div>
            <div class="flex-1 overflow-y-auto px-5 py-5">
              <CollectionFilters
                @clear-all="clearAllAndQuery"
                @navigate="mobileFiltersOpen = false"
              />
            </div>
            <div class="px-5 py-4 border-t border-border-warm bg-linen flex items-center gap-3">
              <button
                v-if="activeFilterTotal"
                type="button"
                class="rounded-full border border-forest/35 px-4 py-2.5 text-xs font-semibold text-forest cursor-pointer"
                @click="clearAllAndQuery"
              >
                {{ t('catalog.clearAll') }}
              </button>
              <button
                type="button"
                class="flex-1 rounded-full bg-terracotta hover:bg-terracotta-dark text-cream py-2.5 text-xs font-semibold cursor-pointer transition-colors"
                @click="mobileFiltersOpen = false"
              >
                {{ t('catalog.applyResults') }} ({{ sortedProducts.length }})
              </button>
            </div>
          </aside>
        </div>
      </Transition>
    </Teleport>
  </main>
</template>
