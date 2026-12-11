import { ref, computed, watch } from 'vue'
import { defineStore, acceptHMRUpdate } from 'pinia'
import {
  PLP_PAGE_SIZE,
  catalogProducts,
  collections,
  filterGroups as baseFilterGroups,
  sortOptions,
} from '@/data/catalogData'

const RECENT_STORAGE_KEY = 'potolife_recently_viewed_v1'
const DEFAULT_RECENT_IDS = ['c-peace-lily', 'p-monstera', 'c-money-tree', 'p-orchid']

function loadRecentlyViewed() {
  if (typeof window === 'undefined') return DEFAULT_RECENT_IDS
  try {
    const raw = window.localStorage.getItem(RECENT_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : null
    return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_RECENT_IDS
  } catch {
    return DEFAULT_RECENT_IDS
  }
}

const extendedFilterGroups = [
  ...baseFilterGroups,
  {
    key: 'priceRange',
    label: 'Price Range',
    options: ['under-45', '45-65', 'over-65'],
  },
  {
    key: 'saleStatus',
    label: 'Special Offers',
    options: ['on-sale'],
  },
]

function matchesPriceRange(price, code) {
  if (code === 'under-45') return price < 45
  if (code === '45-65') return price >= 45 && price <= 65
  if (code === 'over-65') return price > 65
  return true
}

function matchesFacets(product, filters) {
  if (
    filters.plantSize.length &&
    !filters.plantSize.some((s) => product.plantSizes.includes(s))
  ) {
    return false
  }
  if (filters.petFriendly.includes('Pet Safe') && !product.petFriendly) {
    return false
  }
  if (filters.careLevel.length && !filters.careLevel.includes(product.careLevel)) {
    return false
  }
  if (filters.personalizable.includes('Personalizable Pot') && !product.personalizable) {
    return false
  }
  if (filters.smartWatering.includes('Smart Watering') && !product.smartWatering) {
    return false
  }
  if (filters.potType.length && !filters.potType.some((t) => product.potTypes.includes(t))) {
    return false
  }
  if (filters.lightLevel.length && !filters.lightLevel.includes(product.lightLevel)) {
    return false
  }
  if (filters.waterNeeds.length && !filters.waterNeeds.includes(product.waterNeeds)) {
    return false
  }
  if (
    filters.priceRange.length &&
    !filters.priceRange.some((code) => matchesPriceRange(product.fromPrice ?? product.price, code))
  ) {
    return false
  }
  if (filters.saleStatus.includes('on-sale') && !product.saleTag && !product.compareAt) {
    return false
  }
  return true
}

function createEmptyFilters() {
  return {
    plantSize: [],
    petFriendly: [],
    careLevel: [],
    personalizable: [],
    smartWatering: [],
    potType: [],
    lightLevel: [],
    waterNeeds: [],
    priceRange: [],
    saleStatus: [],
  }
}

export const useCatalogStore = defineStore('catalog', () => {
  const activeCollectionSlug = ref('all-plants')
  const searchFilter = ref('')
  const selectedFilters = ref(createEmptyFilters())
  const sortBy = ref('featured')
  const viewMode = ref('small')
  const visibleLimit = ref(PLP_PAGE_SIZE)
  const recentlyViewedIds = ref(loadRecentlyViewed())

  watch(
    recentlyViewedIds,
    (ids) => {
      if (typeof window === 'undefined') return
      try {
        window.localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(ids))
      } catch {
        // Ignore storage errors
      }
    },
    { deep: true },
  )

  const collectionList = computed(() => collections)
  const filterGroupList = computed(() => extendedFilterGroups)
  const sortOptionList = computed(() => sortOptions)

  const collectionExists = computed(() =>
    collections.some((c) => c.slug === activeCollectionSlug.value),
  )

  const activeCollection = computed(
    () => collections.find((c) => c.slug === activeCollectionSlug.value) || collections[0],
  )

  const collectionProducts = computed(() =>
    catalogProducts.filter((p) => p.collections.includes(activeCollection.value.slug)),
  )

  const searchMatchedProducts = computed(() => {
    const q = searchFilter.value.trim().toLowerCase()
    if (!q) return collectionProducts.value
    return collectionProducts.value.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.botanicalName.toLowerCase().includes(q) ||
        (p.aka && p.aka.toLowerCase().includes(q)) ||
        p.slug.replace(/-/g, ' ').includes(q) ||
        p.art.replace(/-/g, ' ').includes(q),
    )
  })

  const filteredProducts = computed(() =>
    searchMatchedProducts.value.filter((p) => matchesFacets(p, selectedFilters.value)),
  )

  const collectionCounts = computed(() => {
    const map = {}
    for (const col of collections) {
      map[col.slug] = catalogProducts.filter((p) => p.collections.includes(col.slug)).length
    }
    return map
  })

  const sortedProducts = computed(() => {
    const list = [...filteredProducts.value]
    switch (sortBy.value) {
      case 'best-selling':
      case 'relevant':
        return list.sort((a, b) => b.reviews - a.reviews)
      case 'title-asc':
        return list.sort((a, b) => a.name.localeCompare(b.name))
      case 'title-desc':
        return list.sort((a, b) => b.name.localeCompare(a.name))
      case 'price-asc':
        return list.sort((a, b) => (a.fromPrice ?? a.price) - (b.fromPrice ?? b.price))
      case 'price-desc':
        return list.sort((a, b) => (b.fromPrice ?? b.price) - (a.fromPrice ?? a.price))
      case 'date-asc':
        return list.sort((a, b) => a.createdAt.localeCompare(b.createdAt))
      case 'date-desc':
        return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      default:
        return list
    }
  })

  const visibleProducts = computed(() => sortedProducts.value.slice(0, visibleLimit.value))
  const hasMore = computed(() => visibleLimit.value < sortedProducts.value.length)

  // Dynamically cross-count each facet option against all OTHER active filters (Lively Root / Shopify behavior).
  const facetCounts = computed(() => {
    const base = searchMatchedProducts.value
    const counts = {}
    for (const group of extendedFilterGroups) {
      counts[group.key] = {}
      const otherFilters = { ...selectedFilters.value, [group.key]: [] }
      for (const option of group.options) {
        const probe = { ...otherFilters, [group.key]: [option] }
        counts[group.key][option] = base.filter((p) => matchesFacets(p, probe)).length
      }
    }
    return counts
  })

  const activeFilterChips = computed(() => {
    const chips = []
    for (const group of extendedFilterGroups) {
      for (const value of selectedFilters.value[group.key]) {
        chips.push({ key: group.key, groupLabel: group.label, value })
      }
    }
    return chips
  })

  const recentlyViewedProducts = computed(() =>
    recentlyViewedIds.value
      .map((id) => catalogProducts.find((p) => p.id === id))
      .filter(Boolean),
  )

  function setCollection(slug) {
    activeCollectionSlug.value = slug || 'all-plants'
    visibleLimit.value = PLP_PAGE_SIZE
  }

  function applyRouteState({ slug, query = {} }) {
    activeCollectionSlug.value = slug || 'all-plants'
    selectedFilters.value = createEmptyFilters()
    searchFilter.value = typeof query.q === 'string' ? query.q : ''

    if (typeof query.care === 'string' && extendedFilterGroups.find((g) => g.key === 'careLevel')?.options.includes(query.care)) {
      selectedFilters.value.careLevel = [query.care]
    }
    if (typeof query.light === 'string' && extendedFilterGroups.find((g) => g.key === 'lightLevel')?.options.includes(query.light)) {
      selectedFilters.value.lightLevel = [query.light]
    }
    if (typeof query.price === 'string' && extendedFilterGroups.find((g) => g.key === 'priceRange')?.options.includes(query.price)) {
      selectedFilters.value.priceRange = [query.price]
    }
    visibleLimit.value = PLP_PAGE_SIZE
  }

  function toggleFilter(groupKey, value) {
    const list = selectedFilters.value[groupKey]
    if (!list) return
    const idx = list.indexOf(value)
    if (idx === -1) {
      list.push(value)
    } else {
      list.splice(idx, 1)
    }
    visibleLimit.value = PLP_PAGE_SIZE
  }

  function clearFilters() {
    searchFilter.value = ''
    selectedFilters.value = createEmptyFilters()
    visibleLimit.value = PLP_PAGE_SIZE
  }

  function showMore() {
    visibleLimit.value += PLP_PAGE_SIZE
  }

  function showAll() {
    visibleLimit.value = sortedProducts.value.length
  }

  function getProductBySlug(slug) {
    return catalogProducts.find((p) => p.slug === slug) || null
  }

  function trackRecentlyViewed(productId) {
    recentlyViewedIds.value = [
      productId,
      ...recentlyViewedIds.value.filter((id) => id !== productId),
    ].slice(0, 6)
  }

  function getRecommendationsForProduct(product, limit = 4) {
    if (!product) return recentlyViewedProducts.value.slice(0, limit)
    const recentOthers = recentlyViewedProducts.value.filter((p) => p.id !== product.id)
    if (recentOthers.length >= limit) return recentOthers.slice(0, limit)

    const seen = new Set([product.id, ...recentOthers.map((p) => p.id)])
    const primaryCols = product.collections.filter((c) => c !== 'all-plants')
    const related = catalogProducts.filter(
      (p) => !seen.has(p.id) && p.collections.some((c) => primaryCols.includes(c)),
    )
    const fallback = catalogProducts.filter((p) => !seen.has(p.id) && !related.includes(p))
    return [...recentOthers, ...related, ...fallback].slice(0, limit)
  }

  return {
    collections: collectionList,
    filterGroups: filterGroupList,
    sortOptions: sortOptionList,
    activeCollectionSlug,
    collectionExists,
    activeCollection,
    searchFilter,
    selectedFilters,
    sortBy,
    viewMode,
    visibleLimit,
    collectionCounts,
    filteredProducts,
    sortedProducts,
    visibleProducts,
    hasMore,
    facetCounts,
    activeFilterChips,
    recentlyViewedProducts,
    setCollection,
    applyRouteState,
    toggleFilter,
    clearFilters,
    showMore,
    showAll,
    getProductBySlug,
    trackRecentlyViewed,
    getRecommendationsForProduct,
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useCatalogStore, import.meta.hot))
}
