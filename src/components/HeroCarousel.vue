<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { heroSlides } from '@/data/homeData'
import { useI18n } from '@/composables/useI18n'
import PlantArt from './PlantArt.vue'

const { t } = useI18n()
const activeIndex = ref(0)
const localizedSlide = computed(() => t('hero.slides')[activeIndex.value])
let timer = null
let isPaused = false
let touchStartX = 0
let touchStartY = 0

function goTo(idx) {
  activeIndex.value = (idx + heroSlides.length) % heroSlides.length
}

function resetAutoAdvance() {
  if (timer) clearInterval(timer)
  if (isPaused) return
  timer = setInterval(() => {
    goTo(activeIndex.value + 1)
  }, 9000)
}

function pauseAutoAdvance() {
  isPaused = true
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

function resumeAutoAdvance() {
  isPaused = false
  resetAutoAdvance()
}

function handleTouchStart(e) {
  const touch = e.changedTouches?.[0]
  if (!touch) return
  touchStartX = touch.clientX
  touchStartY = touch.clientY
}

function handleTouchEnd(e) {
  const touch = e.changedTouches?.[0]
  if (!touch) return
  const dx = touch.clientX - touchStartX
  const dy = touch.clientY - touchStartY
  if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
    goTo(dx < 0 ? activeIndex.value + 1 : activeIndex.value - 1)
    resetAutoAdvance()
  }
}

onMounted(() => {
  resetAutoAdvance()
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <section
    id="top"
    class="relative h-[420px] sm:h-[440px] lg:h-[460px] w-full overflow-hidden bg-forest"
    @mouseenter="pauseAutoAdvance"
    @mouseleave="resumeAutoAdvance"
    @focusin="pauseAutoAdvance"
    @focusout="resumeAutoAdvance"
    @touchstart.passive="handleTouchStart"
    @touchend.passive="handleTouchEnd"
  >
    <Transition
      mode="out-in"
      enter-active-class="transition duration-700 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-500 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div :key="heroSlides[activeIndex].id" class="absolute inset-0">
        <!-- Animated Backdrop -->
        <div class="absolute inset-0 animate-ken-burns">
          <PlantArt :art="heroSlides[activeIndex].art" :alt="localizedSlide.title" />
        </div>
        <div class="absolute inset-0 bg-gradient-to-b from-black/20 via-black/25 to-black/40" />

        <!-- Centered Hero Copy -->
        <div class="relative z-10 h-full mx-auto max-w-3xl px-5 sm:px-16 pb-10 pt-6 flex flex-col items-center justify-center text-center text-cream">
          <span class="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-cream/90 mb-2.5 sm:mb-3">
            {{ localizedSlide.eyebrow }}
          </span>
          <h1 class="font-display font-normal text-3xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-tight mb-3 sm:mb-4">
            {{ localizedSlide.title }}
          </h1>
          <p class="max-w-xl text-sm sm:text-base font-light text-cream/90 mb-6 sm:mb-7">
            {{ localizedSlide.subtitle }}
          </p>

          <div class="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <RouterLink
              :to="heroSlides[activeIndex].ctaVariant === 'berry' ? '/collections/holiday' : '/collections/all-plants'"
              class="rounded-full px-8 py-3 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              :class="
                heroSlides[activeIndex].ctaVariant === 'berry'
                  ? 'bg-berry hover:bg-berry-nav text-cream'
                  : 'bg-terracotta hover:bg-terracotta-dark text-cream'
              "
            >
              {{ localizedSlide.ctaLabel }}
            </RouterLink>
            <RouterLink
              v-if="localizedSlide.secondaryLabel"
              to="/collections/plant-gifts"
              class="rounded-full border border-cream/70 px-7 py-3 text-xs sm:text-sm font-medium text-cream hover:bg-cream hover:text-forest transition-colors duration-300"
            >
              {{ localizedSlide.secondaryLabel }}
            </RouterLink>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Prev / Next Controls -->
    <button
      type="button"
      aria-label="Previous slide"
      class="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-cream/20 hover:bg-cream/35 text-cream items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
      @click="goTo(activeIndex - 1); resetAutoAdvance()"
    >
      &lsaquo;
    </button>
    <button
      type="button"
      aria-label="Next slide"
      class="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-cream/20 hover:bg-cream/35 text-cream items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
      @click="goTo(activeIndex + 1); resetAutoAdvance()"
    >
      &rsaquo;
    </button>

    <!-- Pagination Dots -->
    <div class="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
      <button
        v-for="(slide, idx) in heroSlides"
        :key="slide.id"
        type="button"
        :aria-label="`Go to slide ${idx + 1}`"
        class="h-2 rounded-full transition-all duration-300 cursor-pointer"
        :class="idx === activeIndex ? 'w-7 bg-cream' : 'w-2 bg-cream/50 hover:bg-cream/80'"
        @click="goTo(idx); resetAutoAdvance()"
      />
    </div>
  </section>
</template>
