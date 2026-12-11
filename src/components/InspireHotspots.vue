<script setup>
import { ref, computed } from 'vue'
import { useI18n } from '@/composables/useI18n'
import { inspireHotspots } from '@/data/homeData'
import PlantArt from './PlantArt.vue'
import ProductCard from './ProductCard.vue'

const { t } = useI18n()

const activeSpotId = ref(inspireHotspots[0].id)

const activeSpot = computed(
  () => inspireHotspots.find((s) => s.id === activeSpotId.value) || inspireHotspots[0],
)

function spotLabel(spot) {
  const map = t('hotspots')
  return (map && typeof map === 'object' && map[spot.id]) || spot.label
}
</script>

<template>
  <section class="reveal-section mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-12 lg:py-[60px]">
    <div class="text-center mb-10">
      <h2 class="font-display font-normal text-3xl sm:text-[38px] text-forest mb-2">{{ t('home.getInspired') }}</h2>
      <p class="text-sm font-light text-forest/75">
        {{ t('home.getInspiredSub') }}
      </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <!-- Interactive Hotspot Room Image (~65%) -->
      <div class="lg:col-span-8 relative rounded-2xl overflow-hidden aspect-[4/3] bg-sand">
        <PlantArt art="living-room" alt="Sunlit living room styled with indoor plants" />

        <button
          v-for="spot in inspireHotspots"
          :key="spot.id"
          type="button"
          :aria-label="spotLabel(spot)"
          :style="{ left: `${spot.x}%`, top: `${spot.y}%` }"
          class="absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-110"
          @click="activeSpotId = spot.id"
        >
          <span
            v-if="activeSpotId === spot.id"
            class="absolute inset-0 rounded-full bg-berry/50 animate-hotspot-ring"
          />
          <span
            class="relative w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shadow-md transition-colors"
            :class="
              activeSpotId === spot.id
                ? 'bg-berry text-cream ring-4 ring-cream/80'
                : 'bg-cream text-berry hover:bg-berry hover:text-cream'
            "
          >
            +
          </span>
        </button>

        <div class="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-full bg-cream/90 backdrop-blur-xs px-3.5 py-1.5 text-xs font-medium text-forest">
          {{ spotLabel(activeSpot) }}
        </div>
      </div>

      <!-- Live-Linked Product Card (~35%) -->
      <div class="lg:col-span-4 flex justify-center">
        <div class="w-full max-w-[300px]">
          <Transition
            mode="out-in"
            enter-active-class="transition duration-300 ease-out"
            enter-from-class="opacity-0 translate-y-2 scale-[0.98]"
            enter-to-class="opacity-100 translate-y-0 scale-100"
            leave-active-class="transition duration-150 ease-in"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
          >
            <ProductCard :key="activeSpot.product.id" :product="activeSpot.product" />
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>
