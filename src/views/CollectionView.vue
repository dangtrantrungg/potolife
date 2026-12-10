<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useCatalogStore } from '@/stores/catalog'
import { useI18n } from '@/composables/useI18n'
import { plpViewModes } from '@/data/catalogData'
import PlantArt from '@/components/PlantArt.vue'
import ProductCard from '@/components/ProductCard.vue'

const route = useRoute()
const router = useRouter()
const catalogStore = useCatalogStore()
const { t } = useI18n()
const {
  collections,
  filterGroups,
  sortOptions,
  activeCollection,
  searchFilter,
  selectedFilters,
  sortBy,
  viewMode,
  collectionCounts,
  sortedProducts,
  visibleProducts,
  hasMore,
  facetCounts,
  activeFilterChips,
} = storeToRefs(catalogStore)

const openGroups = ref(['plantSize', 'petFriendly', 'careLevel', 'lightLevel'])
const mobileFiltersOpen = ref(false)

const quickPills = [
  { key: 'petFriendly', value: 'Pet Safe', label: 'Pet Friendly' },
  { key: 'careLevel', value: 'Easy', label: 'Easy Care' },
  { key: 'lightLevel', value: 'Low / Shade', label: 'Low Light' },
  { key: 'personalizable', value: 'Personalizable Pot', label: 'Personalizable' },
  { key: 'smartWatering', value: 'Smart Watering', label: 'Smart Watering' },
]

const currentViewCols = computed(
  () => plpViewModes.find((m) => m.id === viewMode.value)?.colsClass || plpViewModes[1].colsClass,
)

function toggleGroup(key) {
  const idx = openGroups.value.indexOf(key)
  if (idx === -1) openGroups.value.push(key)
  else openGroups.value.splice(idx, 1)
}

function clearAllAndQuery() {
  catalogStore.clearFilters()
  if (route.query.q) {
    router.replace({ path: route.path })
  }
}

watch(
  () => [route.params.slug, route.query.q],
  ([slug, q]) => {
    catalogStore.setCollection(slug)
    searchFilter.value = typeof q === 'string' ? q : ''
  },
  { immediate: true },
)
</script>

<template>
  <main class="bg-cream text-forest min-h-screen">
    <!-- Full-Width Collection Banner -->
    <section class="relative h-48 sm:h-56 overflow-hidden bg-forest flex items-center justify-center text-center px-6">
      <div class="absolute inset-0 opacity-45">
        <PlantArt :art="activeCollection.art" :alt="activeCollection.title" />
      </div>
      <div class="relative z-10 max-w-2xl text-cream">
        <span class="text-[12px] font-semibold tracking-[0.18em] uppercase text-cream/80 block mb-2">
          {{ t('catalog.eyebrow') }}
        </span>
        <h1 class="font-display font-normal text-4xl sm:text-5xl mb-2">
          {{ t(`catalog.collections.${activeCollection.slug}.title`) }}
        </h1>
        <p class="text-sm sm:text-base font-light text-cream/85">
          {{ t(`catalog.collections.${activeCollection.slug}.subtitle`) }}
        </p>
      </div>
    </section>

    <!-- Main 2-Column Content -->
    <div class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <!-- Sidebar (Desktop + Toggleable Mobile) -->
        <aside class="lg:col-span-3 space-y-6" :class="mobileFiltersOpen ? 'block' : 'hidden lg:block'">
          <!-- Shop by Collection (All 8 Collections) -->
          <div class="pb-5 border-b border-border-warm">
            <h2 class="text-xs font-semibold uppercase tracking-[0.16em] text-forest/65 mb-3">
              {{ t('catalog.shopByCollection') }}
            </h2>
            <ul class="space-y-1.5">
              <li v-for="col in collections" :key="col.slug">
                <RouterLink
                  :to="`/collections/${col.slug}`"
                  class="flex items-center justify-between text-sm transition-colors py-0.5"
                  :class="
                    col.slug === activeCollection.slug
                      ? 'font-semibold text-terracotta-dark'
                      : 'text-forest/80 hover:text-forest'
                  "
                >
                  <span>{{ t(`catalog.collections.${col.slug}.title`) }}</span>
                  <span class="text-xs text-forest/45">({{ collectionCounts[col.slug] }})</span>
                </RouterLink>
              </li>
            </ul>
          </div>

          <!-- Active Filter Chips -->
          <div v-if="activeFilterChips.length || searchFilter" class="space-y-2 pb-4 border-b border-border-warm">
            <div class="flex items-center justify-between text-xs">
              <span class="font-semibold">{{ t('catalog.activeFilters') }}</span>
              <button
                type="button"
                class="underline text-berry hover:text-berry-nav cursor-pointer"
                @click="clearAllAndQuery"
              >
                {{ t('catalog.clearAll') }}
              </button>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <button
                v-if="searchFilter"
                type="button"
                class="inline-flex items-center gap-1 rounded-full bg-forest text-cream px-2.5 py-1 text-[12px] font-medium cursor-pointer"
                @click="clearAllAndQuery"
              >
                <span>Search: &ldquo;{{ searchFilter }}&rdquo;</span>
                <span>&times;</span>
              </button>
              <button
                v-for="chip in activeFilterChips"
                :key="`${chip.key}-${chip.value}`"
                type="button"
                class="inline-flex items-center gap-1 rounded-full bg-sand border border-border-warm px-2.5 py-1 text-[12px] font-medium hover:bg-forest hover:text-cream transition-colors cursor-pointer"
                @click="catalogStore.toggleFilter(chip.key, chip.value)"
              >
                <span>{{ chip.value }}</span>
                <span>&times;</span>
              </button>
            </div>
          </div>

          <!-- 8 Collapsible Facet Groups -->
          <div class="divide-y divide-border-warm">
            <div v-for="group in filterGroups" :key="group.key" class="py-3.5 first:pt-0">
              <button
                type="button"
                class="w-full flex items-center justify-between text-left text-xs font-semibold uppercase tracking-[0.12em] text-forest cursor-pointer"
                @click="toggleGroup(group.key)"
              >
                <span>{{ t(`catalog.groups.${group.key}`) }}</span>
                <span class="text-base leading-none">{{ openGroups.includes(group.key) ? '−' : '+' }}</span>
              </button>

              <div v-show="openGroups.includes(group.key)" class="mt-3 space-y-2">
                <label
                  v-for="opt in group.options"
                  :key="opt"
                  class="flex items-center justify-between text-sm text-forest/85 cursor-pointer hover:text-forest"
                >
                  <span class="flex items-center gap-2">
                    <input
                      type="checkbox"
                      :checked="selectedFilters[group.key].includes(opt)"
                      class="h-4 w-4 rounded accent-forest cursor-pointer"
                      @change="catalogStore.toggleFilter(group.key, opt)"
                    />
                    <span>{{ opt }}</span>
                  </span>
                  <span class="text-xs text-forest/50">({{ facetCounts[group.key][opt] }})</span>
                </label>
              </div>
            </div>
          </div>
        </aside>

        <!-- Product Grid Column -->
        <section class="lg:col-span-9">
          <!-- Toolbar -->
          <div class="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border-warm">
            <div class="flex items-center gap-3">
              <button
                type="button"
                class="lg:hidden rounded-full border border-forest/30 px-4 py-1.5 text-xs font-medium cursor-pointer"
                @click="mobileFiltersOpen = !mobileFiltersOpen"
              >
                {{ mobileFiltersOpen ? t('catalog.hideFilters') : t('catalog.filters') }}
              </button>
              <p class="text-sm font-medium text-forest/80">
                {{ sortedProducts.length }} {{ t('catalog.productsCount') }}
              </p>
            </div>

            <div class="flex items-center gap-3">
              <select
                v-model="sortBy"
                aria-label="Sort products"
                class="h-9 rounded-full bg-white border border-border-warm px-4 text-xs font-medium text-forest focus:outline-none focus:border-forest/40 cursor-pointer"
              >
                <option v-for="opt in sortOptions" :key="opt.value" :value="opt.value">
                  {{ t(`catalog.sort.${opt.value}`) }}
                </option>
              </select>

              <div class="hidden sm:inline-flex rounded-full border border-border-warm bg-white p-0.5">
                <button
                  v-for="mode in plpViewModes"
                  :key="mode.id"
                  type="button"
                  class="rounded-full px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer"
                  :class="viewMode === mode.id ? 'bg-forest text-cream' : 'text-forest/70 hover:text-forest'"
                  @click="viewMode = mode.id"
                >
                  {{ t(`catalog.viewModes.${mode.id}`) }}
                </button>
              </div>
            </div>
          </div>

          <!-- Quick Filter Pills -->
          <div class="flex flex-wrap items-center gap-2 py-4 mb-3">
            <button
              v-for="pill in quickPills"
              :key="`${pill.key}-${pill.value}`"
              type="button"
              class="rounded-full px-3.5 py-1 text-xs font-medium border transition-colors cursor-pointer"
              :class="
                selectedFilters[pill.key].includes(pill.value)
                  ? 'bg-forest text-cream border-forest'
                  : 'bg-white/80 text-forest border-border-warm hover:border-forest/45'
              "
              @click="catalogStore.toggleFilter(pill.key, pill.value)"
            >
              {{ pill.label }}
            </button>
          </div>

          <!-- Empty State -->
          <div v-if="!visibleProducts.length" class="rounded-2xl bg-sand p-12 text-center space-y-3">
            <p class="font-display text-2xl">{{ t('catalog.noMatchTitle') }}</p>
            <p class="text-sm font-light text-forest/75">
              {{ t('catalog.noMatchBody') }} {{ collectionCounts['all-plants'] }} {{ t('catalog.plantsWord') }}.
            </p>
            <button
              type="button"
              class="rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-7 py-2.5 text-xs font-semibold cursor-pointer transition-colors"
              @click="clearAllAndQuery"
            >
              {{ t('catalog.clearAllFilters') }}
            </button>
          </div>

          <!-- Product Grid / List -->
          <div v-else class="grid gap-5" :class="currentViewCols">
            <ProductCard
              v-for="product in visibleProducts"
              :key="product.id"
              :product="product"
              :layout="viewMode === 'list' ? 'list' : 'grid'"
            />
          </div>

          <!-- Pagination / Show More -->
          <div v-if="visibleProducts.length" class="mt-10 text-center space-y-3">
            <p class="text-xs text-forest/65">
              {{ t('catalog.showing') }} {{ visibleProducts.length }} {{ t('catalog.of') }} {{ sortedProducts.length }} {{ t('catalog.productsCount') }}
            </p>
            <div v-if="hasMore" class="flex items-center justify-center gap-3">
              <button
                type="button"
                class="rounded-full border border-forest/35 px-8 py-2.5 text-xs sm:text-sm font-medium text-forest hover:bg-forest hover:text-cream transition-colors cursor-pointer"
                @click="catalogStore.showMore()"
              >
                {{ t('catalog.showMore') }} ({{ sortedProducts.length - visibleProducts.length }} {{ t('catalog.remaining') }})
              </button>
              <button
                type="button"
                class="rounded-full bg-sand hover:bg-forest hover:text-cream px-6 py-2.5 text-xs sm:text-sm font-medium text-forest transition-colors cursor-pointer"
                @click="catalogStore.showAll()"
              >
                {{ t('catalog.viewAllCount') }} {{ sortedProducts.length }}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  </main>
</template>
