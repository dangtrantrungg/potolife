import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import {
  PLP_PAGE_SIZE,
  catalogProducts,
  collections,
  filterGroups as baseFilterGroups,
  sortOptions,
} from '@/data/catalogData'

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
    !filters.priceRange.some((code) => matchesPriceRange(product.price, code))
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
  const recentlyViewedIds = ref(['c-peace-lily', 'p-monstera', 'c-money-tree'])

  const collectionList = computed(() => collections)
  const filterGroupList = computed(() => extendedFilterGroups)
  const sortOptionList = computed(() => sortOptions)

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
        (p.aka && p.aka.toLowerCase().includes(q)),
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
        return list.sort((a, b) => a.price - b.price)
      case 'price-desc':
        return list.sort((a, b) => b.price - a.price)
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
    return catalogProducts.find((p) => p.slug === slug) || catalogProducts[0]
  }

  function trackRecentlyViewed(productId) {
    recentlyViewedIds.value = [
      productId,
      ...recentlyViewedIds.value.filter((id) => id !== productId),
    ].slice(0, 6)
  }

  return {
    collections: collectionList,
    filterGroups: filterGroupList,
    sortOptions: sortOptionList,
    activeCollectionSlug,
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
    toggleFilter,
    clearFilters,
    showMore,
    showAll,
    getProductBySlug,
    trackRecentlyViewed,
  }
})
