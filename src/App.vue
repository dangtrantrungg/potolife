<script setup>
import { ref, onUnmounted } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useShopStore } from '@/stores/shop'
import { notifyPageEnter } from '@/utils/pageTransition'
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import CartDrawer from '@/components/CartDrawer.vue'

const route = useRoute()
const router = useRouter()
const shopStore = useShopStore()
const { toastMessage } = storeToRefs(shopStore)

const hideChrome = ref(Boolean(route.meta.hideLayout))

const removeAfterEach = router.afterEach((to, from) => {
  if (!from.matched.length || to.path === from.path) {
    hideChrome.value = Boolean(to.meta.hideLayout)
  }
})

onUnmounted(() => {
  removeAfterEach()
})

function handleBeforeEnter() {
  hideChrome.value = Boolean(route.meta.hideLayout)
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-cream text-forest font-sans">
    <SiteHeader v-if="!hideChrome" />

    <div class="flex-1">
      <RouterView v-slot="{ Component, route: currentRoute }">
        <Transition
          name="page-transition"
          mode="out-in"
          @before-enter="handleBeforeEnter"
          @enter="notifyPageEnter"
        >
          <component :is="Component" :key="currentRoute.path" />
        </Transition>
      </RouterView>
    </div>

    <SiteFooter v-if="!hideChrome" />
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
