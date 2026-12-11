<script setup>
import { ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useCatalogStore } from '@/stores/catalog'
import { useI18n } from '@/composables/useI18n'

const emit = defineEmits(['clear-all', 'navigate'])

const catalogStore = useCatalogStore()
const { t } = useI18n()
const {
  collections,
  filterGroups,
  activeCollection,
  searchFilter,
  selectedFilters,
  facetCounts,
  activeFilterChips,
} = storeToRefs(catalogStore)

const openGroups = ref(['plantSize', 'petFriendly'])

watch(
  selectedFilters,
  (filters) => {
    for (const [key, vals] of Object.entries(filters || {})) {
      if (vals?.length && !openGroups.value.includes(key)) {
        openGroups.value.push(key)
      }
    }
  },
  { immediate: true, deep: true },
)

function isOptionDisabled(groupKey, opt) {
  return (
    facetCounts.value[groupKey]?.[opt] === 0 &&
    !selectedFilters.value[groupKey]?.includes(opt)
  )
}

function toggleGroup(key) {
  const idx = openGroups.value.indexOf(key)
  if (idx === -1) openGroups.value.push(key)
  else openGroups.value.splice(idx, 1)
}

function optionLabel(groupKey, opt) {
  if (groupKey === 'waterNeeds' && opt === 'Medium') {
    return t('catalog.options.waterMedium')
  }
  const translated = t(`catalog.options.${opt}`)
  return translated === `catalog.options.${opt}` ? opt : translated
}

function activeCountForGroup(key) {
  return selectedFilters.value[key]?.length || 0
}
</script>

<template>
  <div class="font-sans text-forest">
    <!-- SHOP BY COLLECTION (Lively Root Exact Sidebar Style) -->
    <section class="mb-8">
      <h2 class="font-sans font-light text-[18px] sm:text-[19px] leading-[1.45] tracking-[0.025em] uppercase text-forest">
        {{ t('catalog.shopByCollection') }}
      </h2>
      <div class="w-[60px] h-[2px] bg-forest mt-3 mb-4" />

      <ul class="space-y-1.5">
        <li v-for="col in collections" :key="col.slug">
          <RouterLink
            :to="`/collections/${col.slug}`"
            class="block text-[17px] sm:text-[18px] font-light leading-[1.55] transition-colors"
            :class="
              col.slug === activeCollection.slug
                ? 'text-terracotta'
                : 'text-forest hover:text-terracotta-dark'
            "
            @click="emit('navigate')"
          >
            {{ t(`catalog.collections.${col.slug}.title`) }}
          </RouterLink>
        </li>
      </ul>
    </section>

    <!-- FILTER BY Header with Signature 60px Bar -->
    <section>
      <div class="flex items-start justify-between gap-2">
        <div>
          <h2 class="font-sans font-light text-[18px] sm:text-[19px] leading-[1.45] tracking-[0.025em] uppercase text-forest">
            {{ t('catalog.filterBy') }}
          </h2>
          <div class="w-[60px] h-[2px] bg-forest mt-3 mb-4" />
        </div>
        <button
          v-if="activeFilterChips.length || searchFilter"
          type="button"
          class="mt-1 text-xs font-normal underline underline-offset-4 text-berry hover:text-berry-nav cursor-pointer shrink-0"
          @click="emit('clear-all')"
        >
          {{ t('catalog.clearAll') }}
        </button>
      </div>

      <!-- In-Collection Keyword Search -->
      <div class="relative mb-4">
        <input
          v-model="searchFilter"
          type="search"
          :placeholder="t('catalog.searchInCollection')"
          :aria-label="t('catalog.searchInCollection')"
          class="w-full h-9 rounded-full bg-white border border-border-warm pl-3.5 pr-8 text-xs text-forest placeholder:text-forest/45 focus:outline-none focus:border-forest/45 transition-colors"
        />
        <svg
          class="w-3.5 h-3.5 text-forest/50 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          viewBox="0 0 24 24"
        >
          <circle cx="11" cy="11" r="7" />
          <path stroke-linecap="round" d="m20 20-3.5-3.5" />
        </svg>
      </div>

      <!-- Active Terracotta Filter Chips (shown only when filters/search are active) -->
      <div v-if="activeFilterChips.length || searchFilter" class="flex flex-wrap gap-1.5 mb-4">
        <button
          v-if="searchFilter"
          type="button"
          class="inline-flex items-center gap-1.5 rounded-full bg-forest text-cream px-3 py-1 text-xs font-normal cursor-pointer hover:opacity-85 transition-opacity"
          @click="emit('clear-all')"
        >
          <span>&times;</span>
          <span class="truncate max-w-[155px]">&ldquo;{{ searchFilter }}&rdquo;</span>
        </button>

        <button
          v-for="chip in activeFilterChips"
          :key="`${chip.key}-${chip.value}`"
          type="button"
          class="inline-flex items-center gap-1.5 rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-3 py-1 text-xs font-normal transition-colors cursor-pointer"
          @click="catalogStore.toggleFilter(chip.key, chip.value)"
        >
          <span>&times;</span>
          <span>{{ optionLabel(chip.key, chip.value) }}</span>
        </button>
      </div>

      <!-- Collapsible Icon-Annotated Facet Groups -->
      <div class="divide-y divide-border-warm/90">
        <div v-for="group in filterGroups" :key="group.key" class="py-3.5 first:pt-1">
          <button
            type="button"
            :aria-expanded="openGroups.includes(group.key)"
            class="w-full flex items-center justify-between gap-2 text-left text-[17px] sm:text-[18px] font-light leading-[1.4] text-forest hover:text-terracotta-dark transition-colors cursor-pointer"
            @click="toggleGroup(group.key)"
          >
            <span class="flex items-start gap-2.5 min-w-0">
              <!-- Delicate 20x20 Botanical Line Icon per Facet -->
              <svg
                class="w-5 h-5 mt-0.5 shrink-0 text-[#425934]/80"
                fill="none"
                stroke="currentColor"
                stroke-width="1.2"
                viewBox="0 0 24 24"
              >
                <template v-if="group.key === 'plantSize'">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 20V9m0 0C12 5.2 8.5 3.2 4.5 4.2c0 4.3 2.5 6.8 7.5 4.8Zm0 0c0-3.3 3-5.2 7-4.2 0 3.8-2 5.8-7 4.2Z" />
                </template>
                <template v-else-if="group.key === 'petFriendly'">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 10.5V6l3.5 2.5h7L19 6v4.5a6.5 6.5 0 0 1-14 0Z" />
                  <circle cx="9.5" cy="11.5" r="0.7" fill="currentColor" stroke="none" />
                  <circle cx="14.5" cy="11.5" r="0.7" fill="currentColor" stroke="none" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M10.8 14c.7.6 1.7.6 2.4 0" />
                </template>
                <template v-else-if="group.key === 'careLevel'">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M7 10h8v7a1.5 1.5 0 0 1-1.5 1.5h-5A1.5 1.5 0 0 1 7 17v-7Zm8 1.5 4-2.5m-12 1H5.5a1.5 1.5 0 0 0 0 3H7m2-3V8.5a2 2 0 0 1 4 0V10" />
                </template>
                <template v-else-if="group.key === 'personalizable'">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 9h12l-1.3 9.5a1.5 1.5 0 0 1-1.5 1.3H8.8a1.5 1.5 0 0 1-1.5-1.3L6 9Zm-1-3h14v3H5V6Z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 16.5s-2.5-1.7-2.5-3.2a1.4 1.4 0 0 1 2.5-.8 1.4 1.4 0 0 1 2.5.8c0 1.5-2.5 3.2-2.5 3.2Z" />
                </template>
                <template v-else-if="group.key === 'smartWatering'">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 9h12l-1.3 9.5a1.5 1.5 0 0 1-1.5 1.3H8.8a1.5 1.5 0 0 1-1.5-1.3L6 9Zm-1-3h14v3H5V6Z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 11.5c-1.2 1.7-1.8 2.7-1.8 3.6a1.8 1.8 0 0 0 3.6 0c0-.9-.6-1.9-1.8-3.6Z" />
                </template>
                <template v-else-if="group.key === 'potType'">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 9h12l-1.3 9.5a1.5 1.5 0 0 1-1.5 1.3H8.8a1.5 1.5 0 0 1-1.5-1.3L6 9Zm-1-3h14v3H5V6Z" />
                </template>
                <template v-else-if="group.key === 'lightLevel'">
                  <circle cx="12" cy="12" r="3.8" />
                  <path stroke-linecap="round" d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
                </template>
                <template v-else-if="group.key === 'waterNeeds'">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8.5 5C6.8 7.3 5.2 9.2 5.2 11.4a3.3 3.3 0 1 0 6.6 0C11.8 9.2 10.2 7.3 8.5 5Zm7.8 6c-1.3 1.9-2.5 3.3-2.5 5a2.5 2.5 0 0 0 5 0c0-1.7-1.2-3.1-2.5-5Z" />
                </template>
                <template v-else-if="group.key === 'priceRange'">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 3.5v17m3.8-13.5c0-1.4-1.7-2.4-3.8-2.4s-3.8 1-3.8 2.4 1.7 2.4 3.8 2.4 3.8 1 3.8 2.4-1.7 2.4-3.8 2.4-3.8-1-3.8-2.4" />
                </template>
                <template v-else>
                  <path stroke-linecap="round" stroke-linejoin="round" d="M20 11.5 12.5 4H5.5v7l7.5 7.5 7-7Z" />
                  <circle cx="9" cy="7.5" r="0.9" fill="currentColor" stroke="none" />
                </template>
              </svg>

              <span>
                {{ t(`catalog.groups.${group.key}`) }}
                <span
                  v-if="activeCountForGroup(group.key)"
                  class="ml-1 inline-flex items-center justify-center min-w-4.5 h-4.5 px-1 rounded-full bg-terracotta text-cream text-[10px] font-medium align-middle"
                >
                  {{ activeCountForGroup(group.key) }}
                </span>
              </span>
            </span>

            <svg
              class="w-3.5 h-3.5 shrink-0 text-forest/75 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              :class="openGroups.includes(group.key) ? 'rotate-180' : ''"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6" />
            </svg>
          </button>

          <!-- Smooth Slide Up/Down Accordion (Grid 0fr <-> 1fr) -->
          <div
            class="grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            :class="openGroups.includes(group.key) ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
            :aria-hidden="!openGroups.includes(group.key)"
            :inert="!openGroups.includes(group.key)"
          >
            <div class="overflow-hidden">
              <ul
                class="pt-3 pb-1 space-y-2.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                :class="openGroups.includes(group.key) ? 'translate-y-0' : '-translate-y-1.5'"
              >
                <li v-for="opt in group.options" :key="opt">
                  <label
                    class="group/opt flex items-center gap-2.5 text-[15px] sm:text-[16px] leading-[1.45] select-none transition-colors"
                    :class="[
                      isOptionDisabled(group.key, opt) ? 'cursor-not-allowed' : 'cursor-pointer',
                      selectedFilters[group.key].includes(opt)
                        ? 'font-medium text-forest'
                        : facetCounts[group.key][opt] === 0
                          ? 'font-light text-forest/35'
                          : 'font-light text-forest',
                    ]"
                  >
                    <input
                      type="checkbox"
                      :checked="selectedFilters[group.key].includes(opt)"
                      :disabled="isOptionDisabled(group.key, opt)"
                      class="sr-only"
                      @change="catalogStore.toggleFilter(group.key, opt)"
                    />
                    <span
                      aria-hidden="true"
                      class="w-4 h-4 shrink-0 border flex items-center justify-center transition-colors"
                      :class="
                        selectedFilters[group.key].includes(opt)
                          ? 'border-forest bg-transparent'
                          : isOptionDisabled(group.key, opt)
                            ? 'border-[#e4e3da] bg-transparent'
                            : 'border-[#d8d8ce] group-hover/opt:border-forest/55 bg-transparent'
                      "
                    >
                      <span
                        class="w-2.5 h-2.5 bg-forest block transition-all duration-150 ease-out"
                        :class="selectedFilters[group.key].includes(opt) ? 'scale-100 opacity-100' : 'scale-0 opacity-0'"
                      />
                    </span>
                    <span :class="isOptionDisabled(group.key, opt) ? '' : 'group-hover/opt:underline underline-offset-2'">
                      {{ optionLabel(group.key, opt) }} ({{ facetCounts[group.key][opt] }})
                    </span>
                  </label>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
