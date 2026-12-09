<script setup>
import { sizeChart } from '@/data/catalogData'

defineProps({
  open: {
    type: Boolean,
    required: true,
  },
})

const emit = defineEmits(['close'])
</script>

<template>
  <Transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-center justify-center bg-forest/45 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Plant Size Chart"
      @click.self="emit('close')"
    >
      <div class="w-full max-w-lg rounded-2xl bg-cream border border-border-warm shadow-xl p-6 sm:p-8 text-forest">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-display text-2xl sm:text-3xl">Plant Size Chart</h3>
          <button
            type="button"
            aria-label="Close size chart"
            class="w-8 h-8 rounded-full bg-sand hover:bg-forest hover:text-cream flex items-center justify-center transition-colors cursor-pointer"
            @click="emit('close')"
          >
            &times;
          </button>
        </div>

        <p class="text-sm font-light text-forest/75 mb-5">
          Heights are measured from the bottom of the pot to the top foliage tip.
        </p>

        <div class="overflow-hidden rounded-xl border border-border-warm">
          <table class="w-full text-left text-sm">
            <thead class="bg-sand text-xs font-semibold uppercase tracking-wider text-forest/75">
              <tr>
                <th class="px-4 py-3">Size</th>
                <th class="px-4 py-3">Pot Diameter</th>
                <th class="px-4 py-3">Total Height</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border-warm bg-cream">
              <tr v-for="row in sizeChart" :key="row.code">
                <td class="px-4 py-3 font-medium">
                  <span class="inline-block w-6 text-xs font-semibold text-terracotta-dark">{{ row.code }}</span>
                  {{ row.name }}
                </td>
                <td class="px-4 py-3 text-forest/80">{{ row.potDiameter }}</td>
                <td class="px-4 py-3 text-forest/80">{{ row.plantHeight }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </Transition>
</template>
