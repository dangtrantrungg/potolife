<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import PlantArt from './PlantArt.vue'

const props = defineProps({
  gallery: {
    type: Array,
    required: true,
  },
  productId: {
    type: String,
    required: true,
  },
  productName: {
    type: String,
    default: '',
  },
  botanicalName: {
    type: String,
    default: '',
  },
  modelValue: {
    type: Number,
    default: 0,
  },
})

const emit = defineEmits(['update:modelValue'])

const ZOOM_LEVELS = [1, 2, 3]

const inlineZoomActive = ref(false)
const inlineOrigin = ref({ x: 50, y: 50 })

const lightboxOpen = ref(false)
const lightboxZoom = ref(1)
const lightboxOrigin = ref({ x: 50, y: 50 })

let wheelCooldown = false

const currentSlide = computed(() => props.gallery[props.modelValue] || props.gallery[0])
const slideNumberLabel = computed(() => String(props.modelValue + 1).padStart(2, '0'))
const totalSlidesLabel = computed(() => String(props.gallery.length).padStart(2, '0'))

function setSlide(idx) {
  const len = props.gallery.length
  if (!len) return
  emit('update:modelValue', (idx + len) % len)
  lightboxZoom.value = 1
  lightboxOrigin.value = { x: 50, y: 50 }
}

function updateOriginFromEvent(e, targetRef) {
  const rect = e.currentTarget.getBoundingClientRect()
  if (!rect.width || !rect.height) return
  const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100))
  const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100))
  targetRef.value = { x, y }
}

function handleInlinePointerEnter(e) {
  if (e.pointerType === 'touch') return
  inlineZoomActive.value = true
  updateOriginFromEvent(e, inlineOrigin)
}

function handleInlinePointerMove(e) {
  if (e.pointerType === 'touch') return
  if (!inlineZoomActive.value) inlineZoomActive.value = true
  updateOriginFromEvent(e, inlineOrigin)
}

function handleInlinePointerLeave() {
  inlineZoomActive.value = false
  inlineOrigin.value = { x: 50, y: 50 }
}

function openLightbox() {
  inlineZoomActive.value = false
  lightboxZoom.value = 1
  lightboxOrigin.value = { x: 50, y: 50 }
  lightboxOpen.value = true
}

function closeLightbox() {
  lightboxOpen.value = false
  lightboxZoom.value = 1
}

function setLightboxZoom(level, e = null) {
  if (e && level > 1) updateOriginFromEvent(e, lightboxOrigin)
  lightboxZoom.value = level
  if (level === 1) lightboxOrigin.value = { x: 50, y: 50 }
}

function cycleLightboxZoom(e) {
  const next = lightboxZoom.value === 1 ? 2 : lightboxZoom.value === 2 ? 3 : 1
  setLightboxZoom(next, e)
}

function adjustLightboxZoom(delta, e = null) {
  const next = Math.min(3, Math.max(1, lightboxZoom.value + delta))
  setLightboxZoom(next, e)
}

function handleLightboxWheel(e) {
  if (wheelCooldown) return
  wheelCooldown = true
  setTimeout(() => {
    wheelCooldown = false
  }, 160)
  if (e.deltaY < 0) adjustLightboxZoom(1, e)
  else if (e.deltaY > 0) adjustLightboxZoom(-1, e)
}

function handleLightboxPointerMove(e) {
  if (lightboxZoom.value <= 1) return
  updateOriginFromEvent(e, lightboxOrigin)
}

function handleKeydown(e) {
  if (!lightboxOpen.value) return
  if (e.key === 'Escape') {
    closeLightbox()
  } else if (e.key === 'ArrowLeft') {
    setSlide(props.modelValue - 1)
  } else if (e.key === 'ArrowRight') {
    setSlide(props.modelValue + 1)
  } else if (e.key === '+' || e.key === '=') {
    adjustLightboxZoom(1)
  } else if (e.key === '-') {
    adjustLightboxZoom(-1)
  } else if (e.key === '0') {
    setLightboxZoom(1)
  }
}

watch(lightboxOpen, (open) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = open ? 'hidden' : ''
})

watch(
  () => props.productId,
  () => {
    inlineZoomActive.value = false
    lightboxOpen.value = false
    lightboxZoom.value = 1
  },
)

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  if (typeof document !== 'undefined') document.body.style.overflow = ''
})
</script>

<template>
  <div class="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
    <!-- 7 Vertical Thumbnails -->
    <div class="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-y-auto no-scrollbar sm:w-16 md:w-20 sm:max-h-[460px] lg:max-h-[540px] shrink-0">
      <button
        v-for="(slide, idx) in gallery"
        :key="slide.id"
        type="button"
        :title="slide.label"
        class="w-16 sm:w-full aspect-square rounded-xl overflow-hidden bg-sand border-2 transition-all duration-200 cursor-pointer shrink-0"
        :class="
          idx === modelValue
            ? 'border-forest ring-2 ring-forest/15 opacity-100'
            : 'border-transparent opacity-65 hover:opacity-100 hover:border-forest/30'
        "
        @click="setSlide(idx)"
      >
        <PlantArt :art="slide.art" :alt="slide.label" />
      </button>
    </div>

    <!-- Main Viewer with Cursor-Follow Inline Zoom -->
    <div class="relative flex-1 aspect-square rounded-2xl overflow-hidden bg-sand border border-border-warm/80 group">
      <div
        role="button"
        tabindex="0"
        :aria-label="currentSlide.label"
        class="h-full w-full relative overflow-hidden cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-forest"
        @pointerenter="handleInlinePointerEnter"
        @pointermove="handleInlinePointerMove"
        @pointerleave="handleInlinePointerLeave"
        @click="openLightbox"
        @keydown.enter.prevent="openLightbox"
        @keydown.space.prevent="openLightbox"
      >
        <Transition
          mode="out-in"
          enter-active-class="transition duration-300 ease-out"
          enter-from-class="opacity-0 scale-[0.98]"
          enter-to-class="opacity-100 scale-100"
        >
          <div
            :key="`${productId}-${modelValue}`"
            class="h-full w-full transition-transform duration-200 ease-out motion-reduce:transition-none"
            :style="
              inlineZoomActive
                ? {
                    transform: 'scale(1.9)',
                    transformOrigin: `${inlineOrigin.x}% ${inlineOrigin.y}%`,
                  }
                : { transform: 'scale(1)', transformOrigin: '50% 50%' }
            "
          >
            <PlantArt :art="currentSlide.art" :alt="currentSlide.label" />
          </div>
        </Transition>
      </div>

      <!-- Top-Left Slide Counter Pill -->
      <span
        class="absolute top-3 left-3 z-10 rounded-full bg-cream/90 backdrop-blur-xs border border-border-warm/80 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-forest tabular-nums pointer-events-none transition-opacity duration-200"
        :class="inlineZoomActive ? 'opacity-0' : 'opacity-100'"
      >
        {{ slideNumberLabel }} / {{ totalSlidesLabel }}
      </span>

      <!-- Prev / Next Arrows -->
      <button
        type="button"
        aria-label="Previous image"
        class="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-cream/92 hover:bg-forest hover:text-cream border border-border-warm/80 text-forest text-lg flex items-center justify-center shadow-sm cursor-pointer transition-all"
        @click.stop="setSlide(modelValue - 1)"
        @pointerenter="inlineZoomActive = false"
      >
        &lsaquo;
      </button>
      <button
        type="button"
        aria-label="Next image"
        class="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-cream/92 hover:bg-forest hover:text-cream border border-border-warm/80 text-forest text-lg flex items-center justify-center shadow-sm cursor-pointer transition-all"
        @click.stop="setSlide(modelValue + 1)"
        @pointerenter="inlineZoomActive = false"
      >
        &rsaquo;
      </button>

      <!-- Bottom-Left Caption Pill -->
      <span
        class="absolute bottom-3 left-3 z-10 rounded-full bg-cream/92 backdrop-blur-xs border border-border-warm/80 px-3.5 py-1.5 text-[12px] font-medium text-forest pointer-events-none transition-opacity duration-200 max-w-[68%] truncate"
        :class="inlineZoomActive ? 'opacity-0' : 'opacity-100'"
      >
        {{ currentSlide.label }}
      </span>

      <!-- Bottom-Right Fullscreen Zoom Icon Button -->
      <button
        type="button"
        aria-label="Open fullscreen image viewer"
        class="absolute bottom-3 right-3 z-10 w-9 h-9 rounded-full bg-cream/95 hover:bg-forest hover:text-cream border border-border-warm text-forest flex items-center justify-center shadow-sm cursor-pointer transition-all hover:scale-105"
        @click.stop="openLightbox"
        @pointerenter="inlineZoomActive = false"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="7" />
          <path stroke-linecap="round" d="m20 20-3.5-3.5M11 8v6M8 11h6" />
        </svg>
      </button>
    </div>

    <!-- Centered Studio Editorial Gallery Lightbox -->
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
          v-if="lightboxOpen"
          class="fixed inset-0 z-50 bg-forest/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 lg:p-10 overflow-hidden"
          role="dialog"
          aria-modal="true"
          :aria-label="currentSlide.label"
          @click.self="closeLightbox"
        >
          <!-- Framed Two-Column Studio Card -->
          <div
            class="w-full max-w-[1140px] h-[min(90vh,780px)] sm:h-[min(88vh,780px)] rounded-[20px] sm:rounded-[26px] bg-cream text-forest border border-border-warm shadow-[0_32px_90px_-24px_rgba(18,26,17,0.6)] overflow-hidden flex flex-col lg:grid lg:grid-cols-12"
          >
            <!-- Left Column: Studio Photo Stage (~67%) -->
            <div class="flex-1 lg:col-span-8 relative bg-linen flex items-center justify-center px-3 sm:px-8 pt-14 lg:pt-8 pb-16 sm:pb-20 lg:pb-16 min-h-0 overflow-hidden">
              <!-- Mobile Top Bar (visible < lg) -->
              <div class="lg:hidden absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
                <span class="rounded-full bg-cream/95 border border-border-warm px-3 py-1 text-xs font-semibold tabular-nums shadow-xs pointer-events-auto">
                  {{ slideNumberLabel }} / {{ totalSlidesLabel }}
                </span>
                <button
                  type="button"
                  aria-label="Close image viewer"
                  class="w-9 h-9 rounded-full bg-cream/95 border border-border-warm text-forest hover:bg-forest hover:text-cream flex items-center justify-center text-xl leading-none shadow-xs cursor-pointer pointer-events-auto transition-colors"
                  @click="closeLightbox"
                >
                  &times;
                </button>
              </div>

              <!-- Zoomable Photo Canvas -->
              <div
                class="relative w-[min(100%,48vh,600px)] sm:w-[min(100%,54vh,640px)] lg:w-[min(100%,66vh,660px)] aspect-square rounded-2xl overflow-hidden bg-sand ring-1 ring-border-warm/90 shadow-[0_18px_45px_-20px_rgba(52,63,50,0.28)] select-none"
                :class="lightboxZoom >= 3 ? 'cursor-zoom-out' : 'cursor-zoom-in'"
                @pointermove="handleLightboxPointerMove"
                @wheel.prevent="handleLightboxWheel"
                @click="cycleLightboxZoom"
              >
                <Transition
                  mode="out-in"
                  enter-active-class="transition duration-250 ease-out"
                  enter-from-class="opacity-0 scale-[0.98]"
                  enter-to-class="opacity-100 scale-100"
                  leave-active-class="transition duration-150 ease-in"
                  leave-from-class="opacity-100"
                  leave-to-class="opacity-0"
                >
                  <div
                    :key="`${productId}-lb-${modelValue}`"
                    class="h-full w-full transition-transform duration-250 ease-out motion-reduce:transition-none"
                    :style="{
                      transform: `scale(${lightboxZoom})`,
                      transformOrigin: `${lightboxOrigin.x}% ${lightboxOrigin.y}%`,
                    }"
                  >
                    <PlantArt :art="currentSlide.art" :alt="currentSlide.label" />
                  </div>
                </Transition>

                <!-- Minimal Active Zoom Pill -->
                <button
                  v-if="lightboxZoom > 1"
                  type="button"
                  aria-label="Reset zoom"
                  class="absolute top-3.5 right-3.5 z-10 rounded-full bg-forest/90 hover:bg-forest backdrop-blur-xs text-cream px-3 py-1 text-xs font-semibold tabular-nums shadow-md cursor-pointer transition-colors"
                  @click.stop="setLightboxZoom(1)"
                >
                  {{ lightboxZoom }}&times;
                </button>
              </div>

              <!-- Anchored Prev / Next Arrows -->
              <button
                type="button"
                aria-label="Previous image"
                class="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-cream/95 border border-border-warm text-forest hover:bg-forest hover:text-cream hover:border-forest flex items-center justify-center text-xl sm:text-2xl shadow-md cursor-pointer transition-all hover:scale-105"
                @click.stop="setSlide(modelValue - 1)"
              >
                &lsaquo;
              </button>
              <button
                type="button"
                aria-label="Next image"
                class="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-cream/95 border border-border-warm text-forest hover:bg-forest hover:text-cream hover:border-forest flex items-center justify-center text-xl sm:text-2xl shadow-md cursor-pointer transition-all hover:scale-105"
                @click.stop="setSlide(modelValue + 1)"
              >
                &rsaquo;
              </button>

              <!-- Floating Bottom-Center Glass Zoom Control Pill -->
              <div
                class="absolute bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1 rounded-full bg-cream/95 backdrop-blur-md border border-border-warm p-1 shadow-lg"
                role="group"
                aria-label="Zoom controls"
                @click.stop
              >
                <button
                  type="button"
                  aria-label="Zoom out"
                  :disabled="lightboxZoom <= 1"
                  class="w-8 h-8 rounded-full text-forest hover:bg-sand disabled:opacity-30 flex items-center justify-center text-base font-medium cursor-pointer transition-colors"
                  @click="adjustLightboxZoom(-1)"
                >
                  &minus;
                </button>

                <button
                  v-for="lvl in ZOOM_LEVELS"
                  :key="lvl"
                  type="button"
                  class="px-3 h-8 rounded-full text-xs font-semibold tabular-nums transition-all cursor-pointer"
                  :class="
                    lightboxZoom === lvl
                      ? 'bg-forest text-cream shadow-xs'
                      : 'text-forest/70 hover:text-forest hover:bg-sand/80'
                  "
                  @click="setLightboxZoom(lvl)"
                >
                  {{ lvl }}&times;
                </button>

                <button
                  type="button"
                  aria-label="Zoom in"
                  :disabled="lightboxZoom >= 3"
                  class="w-8 h-8 rounded-full text-forest hover:bg-sand disabled:opacity-30 flex items-center justify-center text-base font-medium cursor-pointer transition-colors"
                  @click="adjustLightboxZoom(1)"
                >
                  +
                </button>
              </div>
            </div>

            <!-- Right Column: Clean Editorial Sidebar (~33%, scrollable on short screens) -->
            <aside class="shrink-0 lg:col-span-4 bg-cream border-t lg:border-t-0 lg:border-l border-border-warm p-3 sm:p-5 lg:p-7 flex flex-col gap-5 overflow-x-hidden lg:overflow-y-auto">
              <!-- Desktop Top Row: Counter + Close -->
              <div class="hidden lg:flex items-center justify-between gap-3">
                <span class="rounded-full bg-sand border border-border-warm px-3 py-1 text-xs font-semibold tabular-nums text-forest">
                  {{ slideNumberLabel }} / {{ totalSlidesLabel }}
                </span>
                <button
                  type="button"
                  aria-label="Close image viewer"
                  class="w-9 h-9 rounded-full bg-sand hover:bg-forest hover:text-cream text-forest flex items-center justify-center text-xl leading-none cursor-pointer transition-colors"
                  @click="closeLightbox"
                >
                  &times;
                </button>
              </div>

              <!-- Clean Product Title & Caption -->
              <div class="hidden lg:block space-y-1.5 pb-4 border-b border-border-warm">
                <h2 v-if="productName" class="font-display font-normal text-2xl xl:text-[28px] leading-snug text-forest">
                  {{ productName }}
                </h2>
                <p v-if="botanicalName" class="font-display italic text-sm text-forest/65">
                  {{ botanicalName }}
                </p>
                <p class="text-xs font-medium text-terracotta-dark pt-1 truncate">
                  {{ currentSlide.label }}
                </p>
              </div>

              <!-- Thumbnail Grid (Desktop 3-col / Mobile clean strip without scrollbar) -->
              <div class="flex lg:grid lg:grid-cols-3 gap-2.5 overflow-x-auto lg:overflow-visible no-scrollbar p-1 -m-1">
                <button
                  v-for="(slide, idx) in gallery"
                  :key="slide.id"
                  type="button"
                  :title="slide.label"
                  class="w-14 h-14 lg:w-full lg:h-auto aspect-square rounded-xl overflow-hidden bg-sand transition-all duration-200 cursor-pointer shrink-0"
                  :class="
                    idx === modelValue
                      ? 'ring-2 ring-forest ring-offset-2 ring-offset-cream opacity-100'
                      : 'opacity-65 hover:opacity-100 ring-1 ring-border-warm hover:ring-forest/40'
                  "
                  @click="setSlide(idx)"
                >
                  <PlantArt :art="slide.art" :alt="slide.label" />
                </button>
              </div>
            </aside>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
