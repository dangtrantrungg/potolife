<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useCatalogStore } from '@/stores/catalog'
import { useShopStore } from '@/stores/shop'
import { useI18n } from '@/composables/useI18n'
import { potStyles } from '@/data/catalogData'
import PlantArt from '@/components/PlantArt.vue'
import ProductGallery from '@/components/ProductGallery.vue'
import ProductCard from '@/components/ProductCard.vue'
import SizeChartModal from '@/components/SizeChartModal.vue'
import ProductReviews from '@/components/ProductReviews.vue'

const route = useRoute()
const catalogStore = useCatalogStore()
const shopStore = useShopStore()
const { locale, t, tr } = useI18n()

const ENGRAVING_FEE = 8

const activeSlideIdx = ref(0)
const selectedSizeCode = ref('M')
const selectedPotId = ref('grower')
const selectedColorName = ref('Varies')
const personalizeEnabled = ref(false)
const engravingText = ref('')
const sizeChartOpen = ref(false)
const descOpen = ref(true)
const openCareKey = ref('Light')

const product = computed(() => catalogStore.getProductBySlug(route.params.slug))
const recommendedProducts = computed(() =>
  typeof catalogStore.getRecommendationsForProduct === 'function'
    ? catalogStore.getRecommendationsForProduct(product.value, 4)
    : (catalogStore.recentlyViewedProducts || []).slice(0, 4),
)

const localizedDescription = computed(() => {
  if (!product.value) return ''
  if (locale.value !== 'vi') return product.value.description
  const lightVi = t(`catalog.options.${product.value.lightLevel}`)
  const petVi = product.value.petFriendly ? 'an toàn cho thú cưng và ' : ''
  return `${product.value.name} (${product.value.botanicalName}) được tuyển chọn tươi mới trực tiếp từ vườn ươm, ${petVi}thích nghi tốt với không gian ${lightVi.toLowerCase()}, đi kèm thẻ hướng dẫn chăm sóc chi tiết cho từng mùa.`
})

const localizedCareGuide = computed(() => {
  if (!product.value) return []
  if (locale.value !== 'vi') return product.value.careGuide
  const lightVi = t(`catalog.options.${product.value.lightLevel}`)
  const waterKey = product.value.waterNeeds === 'Medium' ? 'waterMedium' : product.value.waterNeeds
  const waterVi = t(`catalog.options.${waterKey}`)
  return [
    { key: 'Light', summary: lightVi, detail: `Phát triển tốt nhất ở nơi có ${lightVi.toLowerCase()}, tránh nắng gắt buổi trưa chiếu trực tiếp.` },
    { key: 'Water', summary: `Nhu cầu: ${waterVi}`, detail: 'Đợi lớp đất mặt khô khoảng 2–4cm rồi mới tưới đẫm đều quanh gốc và thoát hết nước thừa.' },
    { key: 'Humidity', summary: 'Trung bình (40–60%)', detail: 'Thích nghi tốt với độ ẩm phòng thông thường; có thể phun sương nhẹ lên tán lá khi bật điều hòa.' },
    { key: 'Temperature', summary: '18°C – 28°C', detail: 'Đặt nơi thoáng mát, tránh luồng gió lạnh hoặc hơi nóng phả trực tiếp.' },
    { key: 'Hardiness Zones', summary: 'Nội thất / Nhiệt đới', detail: 'Phù hợp trưng bày quanh năm trong nhà, văn phòng hoặc ban công có mái che.' },
    { key: 'Fertilizing', summary: 'Định kỳ mỗi tháng', detail: 'Bón phân hữu cơ hoặc dung dịch dinh dưỡng pha loãng mỗi 4 tuần vào mùa cây ra lá non.' },
    { key: 'Re-potting', summary: 'Mỗi 18–24 tháng', detail: 'Chuyển sang chậu lớn hơn 3–5cm khi rễ đã ăn kín đáy bầu.' },
    { key: 'Cleaning', summary: 'Lau lá hàng tháng', detail: 'Dùng khăn ẩm mềm lau sạch bụi trên mặt lá giúp cây quang hợp tốt và bóng đẹp.' },
    {
      key: 'Propagation',
      summary: product.value.petFriendly ? 'Tách bụi / Giâm cành (An toàn thú cưng)' : 'Giâm cành hoặc tách bụi',
      detail: 'Nhân giống từ đốt thân khỏe mạnh trong nước sạch hoặc giá thể ẩm thoát nước tốt.',
    },
  ]
})

const selectedSizeObj = computed(() => {
  const sizes = product.value?.sizes || []
  return sizes.find((s) => s.code === selectedSizeCode.value) || sizes[1] || sizes[0] || { code: 'M', name: 'Medium', potDiameter: '6"', height: '20"–24"', price: 0, compareAt: null }
})

const availablePotStyles = computed(() =>
  potStyles.map((pot) => ({
    ...pot,
    unlocked: pot.id !== 'smart-watering' || (Boolean(product.value?.smartWatering) && selectedSizeCode.value !== 'S'),
  })),
)

const selectedPotObj = computed(
  () => availablePotStyles.value.find((p) => p.id === selectedPotId.value) || availablePotStyles.value[0],
)

const engravingSurcharge = computed(() =>
  product.value?.personalizable && personalizeEnabled.value && engravingText.value.trim() ? ENGRAVING_FEE : 0,
)

const unitPrice = computed(
  () => selectedSizeObj.value.price + selectedPotObj.value.surcharge + engravingSurcharge.value,
)
const unitCompareAt = computed(() =>
  selectedSizeObj.value.compareAt
    ? selectedSizeObj.value.compareAt + selectedPotObj.value.surcharge + engravingSurcharge.value
    : null,
)

function selectSize(sz) {
  if (!sz.available) return
  selectedSizeCode.value = sz.code
  if (sz.code === 'S' && selectedPotId.value === 'smart-watering') {
    selectPot(potStyles[0])
  }
}

function selectPot(pot) {
  if (pot.unlocked === false) return
  selectedPotId.value = pot.id
  selectedColorName.value = pot.colors[0].name
  if (pot.id === 'eco-pot') activeSlideIdx.value = 1
  else if (pot.id === 'smart-watering') activeSlideIdx.value = 2
  else activeSlideIdx.value = 0
}

function handleAddToCart() {
  if (!product.value) return
  const cleanEngraving =
    product.value.personalizable && personalizeEnabled.value ? engravingText.value.trim() : ''
  shopStore.addToCart(product.value, {
    size: selectedSizeObj.value.code,
    sizeName: selectedSizeObj.value.name,
    potStyle: selectedPotObj.value.label,
    potColor: selectedColorName.value,
    engraving: cleanEngraving,
    price: unitPrice.value,
    compareAt: unitCompareAt.value,
  })
  shopStore.cartDrawerOpen = true
}

watch(
  () => route.params.slug,
  () => {
    if (!product.value) return
    const firstAvail = product.value.sizes.find((s) => s.code === 'M' && s.available) || product.value.sizes.find((s) => s.available)
    selectedSizeCode.value = firstAvail?.code || 'M'
    selectedPotId.value = 'grower'
    selectedColorName.value = 'Varies'
    personalizeEnabled.value = false
    engravingText.value = ''
    activeSlideIdx.value = 0
    catalogStore.trackRecentlyViewed(product.value.id)
  },
  { immediate: true },
)
</script>

<template>
  <main v-if="!product" class="bg-cream text-forest min-h-[70vh] flex items-center justify-center px-6 py-16 text-center">
    <div class="max-w-md space-y-4">
      <span class="text-xs font-semibold tracking-[0.18em] uppercase text-terracotta-dark">404</span>
      <h1 class="font-display font-normal text-4xl">{{ t('pdp.productNotFoundTitle') }}</h1>
      <p class="text-sm font-light text-forest/75">{{ t('pdp.productNotFoundBody') }}</p>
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
    <!-- Breadcrumb -->
    <nav class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 pt-6 pb-3 text-xs text-forest/65 flex flex-wrap items-center gap-x-2 gap-y-1">
      <RouterLink to="/" class="hover:text-forest">{{ t('pdp.home') }}</RouterLink>
      <span>&rsaquo;</span>
      <RouterLink to="/collections/all-plants" class="hover:text-forest">{{ t('pdp.allPlants') }}</RouterLink>
      <span>&rsaquo;</span>
      <span class="text-forest font-medium">{{ product.name }}</span>
    </nav>

    <!-- Main 2-Column PDP -->
    <section class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
      <!-- Left: 7 Vertical Thumbnails + Main Viewer with Hover & Fullscreen Zoom -->
      <ProductGallery
        v-model="activeSlideIdx"
        :gallery="product.gallery"
        :product-id="product.id"
        :product-name="product.name"
        :botanical-name="product.botanicalName"
      />

      <!-- Right: Purchase Box -->
      <div class="lg:col-span-5 space-y-5">
        <div>
          <div class="flex items-start justify-between gap-4">
            <h1 class="font-display font-normal text-3xl sm:text-[40px] leading-tight text-forest">
              {{ product.name }}
            </h1>
            <button
              type="button"
              :aria-label="`Wishlist ${product.name}`"
              class="w-10 h-10 rounded-full border border-border-warm flex items-center justify-center hover:bg-sand cursor-pointer shrink-0"
              @click="shopStore.toggleWishlist(product)"
            >
              <svg
                class="w-5 h-5"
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
          </div>

          <p class="font-display italic text-base text-forest/70 mt-0.5">{{ product.botanicalName }}</p>
          <p v-if="product.aka" class="text-xs text-forest/60 mt-1">{{ t('pdp.aka') }}: {{ product.aka }}</p>

          <div class="flex flex-wrap items-center gap-3 mt-4">
            <span v-if="product.saleTag" class="rounded px-2.5 py-0.5 text-xs font-semibold bg-berry text-cream">
              {{ tr(product.saleTag) }}
            </span>
            <span v-if="unitCompareAt" class="text-base line-through text-forest/45">
              ${{ unitCompareAt.toFixed(2) }}
            </span>
            <span class="text-2xl font-semibold text-forest">${{ unitPrice.toFixed(2) }}</span>
            <a href="#pdp-reviews" class="sm:ml-auto flex items-center gap-1 text-xs hover:underline">
              <span class="text-terracotta">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
              <span>({{ product.reviews }} {{ t('pdp.reviewsWord') }})</span>
            </a>
          </div>
        </div>

        <p class="rounded-xl bg-sage/45 px-4 py-2.5 text-xs font-medium text-sage-text">
          {{ t('pdp.holidayCallout') }}
        </p>

        <!-- Size Selector -->
        <div>
          <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs mb-2">
            <span><strong>{{ t('pdp.sizeLabel') }}:</strong> {{ tr(selectedSizeObj.name) }} ({{ selectedSizeObj.potDiameter }} {{ t('pdp.pot') }} &middot; {{ selectedSizeObj.height }})</span>
            <button
              type="button"
              class="underline text-forest/75 hover:text-forest cursor-pointer shrink-0"
              @click="sizeChartOpen = true"
            >
              {{ t('pdp.sizeChart') }}
            </button>
          </div>
          <div class="flex items-center gap-2.5">
            <button
              v-for="sz in product.sizes"
              :key="sz.code"
              type="button"
              :disabled="!sz.available"
              class="w-11 h-11 rounded-full border text-xs font-semibold transition-all cursor-pointer disabled:opacity-35 disabled:line-through disabled:cursor-not-allowed"
              :class="
                selectedSizeCode === sz.code
                  ? 'bg-forest text-cream border-forest'
                  : 'bg-white text-forest border-border-warm hover:border-forest'
              "
              @click="selectSize(sz)"
            >
              {{ sz.code }}
            </button>
          </div>
        </div>

        <!-- Pot Style Selector -->
        <div>
          <p class="text-xs mb-2"><strong>{{ t('pdp.potStyle') }}:</strong> {{ tr(selectedPotObj.label) }}</p>
          <div class="grid grid-cols-3 gap-2">
            <button
              v-for="pot in availablePotStyles"
              :key="pot.id"
              type="button"
              :disabled="!pot.unlocked"
              class="relative rounded-xl border px-2 sm:px-3 pt-3 pb-2.5 sm:py-2.5 text-[11px] sm:text-xs leading-tight font-medium transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              :class="
                selectedPotId === pot.id
                  ? 'bg-forest text-cream border-forest'
                  : 'bg-white text-forest border-border-warm hover:border-forest'
              "
              @click="selectPot(pot)"
            >
              <span>{{ tr(pot.label) }}</span>
              <span
                v-if="pot.badge"
                class="absolute -top-2 right-2 rounded-full bg-berry px-1.5 py-0.5 text-[11px] font-semibold text-cream"
              >
                {{ tr(pot.badge) }}
              </span>
            </button>
          </div>
        </div>

        <!-- Pot Color Swatches -->
        <div>
          <p class="text-xs mb-2"><strong>{{ t('pdp.potColor') }}:</strong> {{ tr(selectedColorName) }}</p>
          <div class="flex items-center gap-3">
            <button
              v-for="col in selectedPotObj.colors"
              :key="col.name"
              type="button"
              :aria-label="tr(col.name)"
              :style="{ backgroundColor: col.hex }"
              class="w-8 h-8 rounded-full border border-forest/25 transition-transform cursor-pointer"
              :class="selectedColorName === col.name ? 'ring-2 ring-forest ring-offset-2 ring-offset-cream scale-105' : ''"
              @click="selectedColorName = col.name"
            />
          </div>
        </div>

        <!-- Custom Pot Engraving (Personalizable Plants) -->
        <div v-if="product.personalizable" class="rounded-2xl bg-sand/70 border border-border-warm p-3.5 space-y-2.5">
          <label class="flex items-center justify-between gap-3 cursor-pointer">
            <span class="text-xs font-semibold text-forest flex items-center gap-1.5">
              <span>&#9998;</span>
              <span>{{ t('pdp.personalizeToggle') }} (+${{ ENGRAVING_FEE }}.00)</span>
            </span>
            <input
              v-model="personalizeEnabled"
              type="checkbox"
              class="h-4 w-4 accent-forest cursor-pointer"
            />
          </label>
          <div v-if="personalizeEnabled" class="space-y-1">
            <div class="relative">
              <input
                v-model="engravingText"
                type="text"
                maxlength="24"
                :placeholder="t('pdp.personalizePlaceholder')"
                class="w-full h-9.5 rounded-full bg-white border border-border-warm pl-4 pr-14 text-xs text-forest focus:outline-none focus:border-forest"
              />
              <span class="absolute right-3.5 top-1/2 -translate-y-1/2 text-[11px] text-forest/50 tabular-nums">
                {{ engravingText.length }}/24
              </span>
            </div>
            <p class="text-[11px] text-forest/65 pl-1">{{ t('pdp.personalizeHint') }}</p>
          </div>
        </div>

        <!-- Add to Cart & Guarantees -->
        <div class="space-y-3 pt-2">
          <button
            type="button"
            class="w-full rounded-full bg-terracotta hover:bg-terracotta-dark text-cream py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 cursor-pointer shadow-xs"
            @click="handleAddToCart"
          >
            {{ t('pdp.addToCart') }} &mdash; ${{ unitPrice.toFixed(2) }}
          </button>
          <div class="text-xs text-forest/70 space-y-1 text-center">
            <p>{{ t('pdp.giftInCart') }} &middot; {{ t('pdp.guarantee') }}</p>
            <p>{{ t('pdp.limitNotice') }}</p>
          </div>
        </div>

        <!-- Description Accordion + Quick-Jump Links -->
        <div class="pt-4 border-t border-border-warm space-y-3">
          <button
            type="button"
            class="w-full flex items-center justify-between text-xs font-semibold uppercase tracking-wider cursor-pointer"
            @click="descOpen = !descOpen"
          >
            <span>{{ t('pdp.description') }}</span>
            <span>{{ descOpen ? '−' : '+' }}</span>
          </button>
          <p v-if="descOpen" class="text-sm font-light text-forest/80 leading-relaxed">{{ localizedDescription }}</p>
          <div class="flex flex-wrap gap-4 text-xs font-medium underline underline-offset-4 pt-1">
            <a href="#pdp-care" class="hover:text-terracotta-dark">{{ t('pdp.careGuide') }}</a>
            <a href="#pdp-related" class="hover:text-terracotta-dark">{{ t('pdp.relatedLink') }}</a>
            <a href="#pdp-reviews" class="hover:text-terracotta-dark">{{ t('pdp.reviewsLink') }}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 9-Item Care Guide Accordions -->
    <section id="pdp-care" class="bg-sand/65 py-14 mt-8 border-t border-border-warm">
      <div class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div class="lg:col-span-4 space-y-4">
          <h2 class="font-display font-normal text-3xl sm:text-[38px] text-forest">{{ t('pdp.careGuide') }}</h2>
          <p class="text-sm font-light text-forest/75">
            {{ t('pdp.careGuideSub') }}
          </p>
          <div class="rounded-2xl overflow-hidden aspect-square max-w-xs bg-cream">
            <PlantArt :art="product.art" :alt="product.name" />
          </div>
        </div>

        <div class="lg:col-span-8 divide-y divide-border-warm rounded-2xl bg-cream p-4 sm:p-6 border border-border-warm">
          <div v-for="item in localizedCareGuide" :key="item.key" class="py-3.5 first:pt-0 last:pb-0">
            <button
              type="button"
              class="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
              @click="openCareKey = openCareKey === item.key ? '' : item.key"
            >
              <span class="text-sm font-semibold text-forest shrink-0">{{ tr(item.key) }}</span>
              <span class="text-xs text-forest/65 flex items-center gap-2 sm:gap-3 text-right min-w-0">
                <span class="truncate">{{ item.summary }}</span>
                <span class="text-base shrink-0">{{ openCareKey === item.key ? '−' : '+' }}</span>
              </span>
            </button>
            <p v-show="openCareKey === item.key" class="mt-2 text-sm font-light text-forest/80">
              {{ item.detail }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Related & Recently Viewed (excluding current product) -->
    <section id="pdp-related" class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-14">
      <h2 class="font-display font-normal text-3xl text-forest mb-8">{{ t('pdp.relatedLink') }}</h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
        <ProductCard v-for="rel in recommendedProducts" :key="rel.id" :product="rel" />
      </div>
    </section>

    <ProductReviews :total-reviews="product.reviews" :average-rating="product.rating" />
    <SizeChartModal :open="sizeChartOpen" @close="sizeChartOpen = false" />
  </main>
</template>
