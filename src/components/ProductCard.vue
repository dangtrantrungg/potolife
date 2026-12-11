<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useShopStore } from '@/stores/shop'
import { useI18n } from '@/composables/useI18n'
import PlantArt from './PlantArt.vue'

const { t, tr } = useI18n()

function translateStatusTag(tag) {
  if (tag === 'Best Seller') return t('product.bestSeller')
  if (tag === 'New this year!') return t('product.newYear')
  return tag
}

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
  layout: {
    type: String,
    default: 'grid', // 'grid' | 'list'
  },
})

const shopStore = useShopStore()
const popping = ref(false)

const hoverArt = computed(() => {
  const candidate = props.product.hoverArt || props.product.gallery?.[1]?.art || null
  return candidate && candidate !== props.product.art ? candidate : null
})

function handleWishlist() {
  popping.value = true
  shopStore.toggleWishlist(props.product)
  setTimeout(() => {
    popping.value = false
  }, 380)
}

function handleQuickAdd() {
  shopStore.addToCart(props.product)
  shopStore.cartDrawerOpen = true
}
</script>

<template>
  <article
    class="group flex rounded-xl bg-sand p-2.5 sm:p-3 transition-transform duration-300 ease-out hover:-translate-y-1"
    :class="layout === 'list' ? 'flex-col sm:flex-row gap-4 sm:gap-5 items-stretch' : 'flex-col'"
  >
    <!-- 1:1 Square Product Image Container -->
    <div
      class="relative aspect-square rounded-lg overflow-hidden bg-cream/60 shrink-0"
      :class="layout === 'list' ? 'w-full sm:w-48' : 'w-full mb-3'"
    >
      <RouterLink :to="`/products/${product.slug}`" class="relative block h-full w-full">
        <div class="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none">
          <PlantArt :art="product.art" :alt="product.name" />
        </div>
        <div
          v-if="hoverArt"
          aria-hidden="true"
          class="absolute inset-0 opacity-0 scale-[1.04] transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:scale-100 motion-reduce:transition-none motion-reduce:transform-none"
        >
          <PlantArt :art="hoverArt" :alt="`${product.name} alternate view`" />
        </div>
      </RouterLink>

      <!-- Wishlist Heart Button (Top-Right) -->
      <button
        type="button"
        :aria-label="`Save ${product.name} to wishlist`"
        class="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-cream/85 hover:bg-cream flex items-center justify-center transition-colors cursor-pointer"
        :class="popping ? 'animate-heart-pop' : ''"
        @click="handleWishlist"
      >
        <svg
          class="w-4 h-4 transition-colors"
          :class="shopStore.isWishlisted(product.id) ? 'fill-berry text-berry' : 'fill-none text-forest'"
          stroke="currentColor"
          stroke-width="1.8"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 20.5s-7-4.6-9.2-8.7C1.1 8.6 3.2 5 6.8 5c2 0 3.7 1 5.2 2.7C13.5 6 15.2 5 17.2 5c3.6 0 5.7 3.6 4 6.8-2.2 4.1-9.2 8.7-9.2 8.7Z"
          />
        </svg>
      </button>

      <!-- Stacked Bottom-Left Badges -->
      <div class="absolute bottom-2 left-2 flex flex-col items-start gap-1 pointer-events-none">
        <span
          v-if="product.saleTag"
          class="rounded px-2 py-0.5 text-[11px] font-semibold tracking-wide bg-berry text-cream"
        >
          {{ tr(product.saleTag) }}
        </span>
        <span
          v-if="product.statusTag"
          class="rounded px-2 py-0.5 text-[11px] font-semibold tracking-wide bg-sage text-sage-text"
        >
          {{ translateStatusTag(product.statusTag) }}
        </span>
      </div>

      <!-- Subtle Quick-Add Reveal on Hover (always visible on mobile touch) -->
      <button
        type="button"
        class="inline-flex items-center absolute bottom-2 right-2 rounded-full bg-forest text-cream px-2.5 sm:px-3 py-1 text-[11px] sm:text-[12px] font-medium shadow-xs sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0 transition-all duration-250 cursor-pointer hover:bg-terracotta-dark"
        @click="handleQuickAdd"
      >
        {{ t('product.add') }}
      </button>
    </div>

    <!-- Product Metadata -->
    <div class="flex flex-col flex-1 justify-between gap-2 px-0.5">
      <div>
        <RouterLink :to="`/products/${product.slug}`" class="block">
          <h3 class="text-sm sm:text-base font-medium text-forest leading-snug mb-1 group-hover:text-terracotta-dark transition-colors">
            {{ product.name }}
          </h3>
        </RouterLink>
        <p v-if="layout === 'list'" class="text-xs font-light text-forest/75 mb-2 line-clamp-2">
          {{ product.description }}
        </p>
        <div class="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs">
          <span class="font-semibold text-forest">
            {{ t('product.from') }} ${{ (product.fromPrice ?? product.price).toFixed(2) }}
          </span>
          <span v-if="product.fromCompareAt ?? product.compareAt" class="text-forest/45 line-through">
            ${{ (product.fromCompareAt ?? product.compareAt).toFixed(2) }}
          </span>
        </div>
      </div>

      <div class="space-y-1.5 pt-1">
        <!-- 5 Terracotta Stars -->
        <div class="flex items-center gap-1.5">
          <div class="flex items-center text-terracotta text-xs" aria-label="Rated 5 out of 5">
            <span v-for="n in 5" :key="n">&#9733;</span>
          </div>
          <span class="text-[12px] text-forest/65">({{ product.reviews }})</span>
        </div>

        <!-- Pet Friendly & Personalizable Indicators -->
        <div class="flex flex-wrap items-center gap-1.5 min-h-[24px]">
          <span
            v-if="product.petFriendly"
            class="inline-flex items-center gap-1 text-[12px] font-medium text-sage-text"
          >
            <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <circle cx="7" cy="9" r="2" />
              <circle cx="12" cy="7" r="2" />
              <circle cx="17" cy="9" r="2" />
              <path d="M12 12c-3 0-5.5 2.4-5.5 5 0 1.4 1.1 2.2 2.5 2.2h6c1.4 0 2.5-.8 2.5-2.2 0-2.6-2.5-5-5.5-5Z" />
            </svg>
            {{ t('product.petFriendly') }}
          </span>

          <span
            v-if="product.personalizable"
            class="inline-flex items-center gap-1 rounded-full border border-forest/25 px-2 sm:px-2.5 py-0.5 text-[10px] sm:text-[11px] font-medium text-forest"
          >
            &#9998; {{ t('product.personalizable') }}
          </span>
        </div>
      </div>
    </div>
  </article>
</template>
