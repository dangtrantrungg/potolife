<script setup>
import { RouterView } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useShopStore } from '@/stores/shop'
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import CartDrawer from '@/components/CartDrawer.vue'

const shopStore = useShopStore()
const { toastMessage } = storeToRefs(shopStore)
</script>

<template>
  <div class="min-h-screen flex flex-col bg-cream text-forest font-sans">
    <SiteHeader />

    <div class="flex-1">
      <RouterView />
    </div>

    <SiteFooter />
    <CartDrawer />

    <!-- Subtle Action Toast -->
    <Transition
      enter-active-class="transition duration-250 ease-out"
      enter-from-class="opacity-0 translate-y-3"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-3"
    >
      <div
        v-if="toastMessage"
        role="status"
        class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full bg-forest text-cream px-6 py-2.5 text-xs sm:text-sm font-medium shadow-lg"
      >
        {{ toastMessage }}
      </div>
    </Transition>
  </div>
</template>
