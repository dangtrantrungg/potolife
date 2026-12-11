<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useShopStore } from '@/stores/shop'
import { useI18n } from '@/composables/useI18n'

const emit = defineEmits(['open'])

const route = useRoute()
const router = useRouter()
const shopStore = useShopStore()
const { t } = useI18n()
const { user, isLoggedIn, mockOrders, wishlistIds } = storeToRefs(shopStore)

const menuOpen = ref(false)
const wrapperRef = ref(null)
let closeTimer = null

const accountLabel = computed(() =>
  isLoggedIn.value ? (user.value?.name || '').trim().split(/\s+/)[0] || t('nav.account') : t('nav.account'),
)

const userInitials = computed(() => {
  const parts = (user.value?.name || 'PL').trim().split(/\s+/)
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('')
})

const loginLink = computed(() => {
  const current = route.fullPath
  if (!current || current === '/' || current.startsWith('/account/login')) {
    return '/account/login'
  }
  return { path: '/account/login', query: { redirect: current } }
})

function openMenu() {
  if (!isLoggedIn.value) return
  if (closeTimer) clearTimeout(closeTimer)
  menuOpen.value = true
  emit('open')
}

function scheduleClose() {
  if (closeTimer) clearTimeout(closeTimer)
  closeTimer = setTimeout(() => {
    menuOpen.value = false
  }, 150)
}

function closeNow() {
  if (closeTimer) clearTimeout(closeTimer)
  menuOpen.value = false
}

function toggleMenu() {
  if (menuOpen.value) closeNow()
  else openMenu()
}

function handleSignOut() {
  closeNow()
  shopStore.logout()
  if (route.path.startsWith('/account')) {
    router.push('/')
  }
}

function handleDocumentClick(e) {
  if (menuOpen.value && wrapperRef.value && !wrapperRef.value.contains(e.target)) {
    closeNow()
  }
}

function handleKeydown(e) {
  if (e.key === 'Escape' && menuOpen.value) {
    closeNow()
  }
}

onMounted(() => {
  document.addEventListener('click', handleDocumentClick)
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  if (closeTimer) clearTimeout(closeTimer)
  document.removeEventListener('click', handleDocumentClick)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <!-- Logged-Out Direct Sign-In Link -->
  <RouterLink
    v-if="!isLoggedIn"
    :to="loginLink"
    :aria-label="t('nav.account')"
    class="inline-flex items-center gap-1.5 uppercase tracking-[0.14em] whitespace-nowrap hover:opacity-70 transition-opacity"
  >
    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
      <circle cx="12" cy="8" r="4" />
      <path stroke-linecap="round" d="M4 20c1.8-4 14.2-4 16 0" />
    </svg>
    <span class="hidden sm:inline md:hidden lg:inline">{{ t('nav.account') }}</span>
  </RouterLink>

  <!-- Logged-In Hover / Click Account Dropdown -->
  <div
    v-else
    ref="wrapperRef"
    class="relative"
    @mouseenter="openMenu"
    @mouseleave="scheduleClose"
  >
    <button
      type="button"
      :aria-label="t('nav.account')"
      aria-haspopup="menu"
      :aria-expanded="menuOpen"
      class="inline-flex items-center gap-1.5 uppercase tracking-[0.14em] whitespace-nowrap hover:opacity-75 transition-opacity cursor-pointer py-1"
      @click.stop="toggleMenu"
      @focus="openMenu"
    >
      <span class="relative inline-flex items-center justify-center">
        <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
          <circle cx="12" cy="8" r="4" />
          <path stroke-linecap="round" d="M4 20c1.8-4 14.2-4 16 0" />
        </svg>
        <span class="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-olive ring-1 ring-cream" />
      </span>
      <span class="hidden sm:inline md:hidden lg:inline">{{ accountLabel }}</span>
      <svg
        class="hidden sm:inline-block md:hidden lg:inline-block w-3 h-3 opacity-65 transition-transform duration-200"
        :class="menuOpen ? 'rotate-180' : ''"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        viewBox="0 0 24 24"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6" />
      </svg>
    </button>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-1.5 scale-[0.98]"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 -translate-y-1 scale-[0.98]"
    >
      <!-- Outer pt-2 creates an uninterrupted hover bridge between trigger & card -->
      <div
        v-if="menuOpen && user"
        role="menu"
        class="absolute right-0 top-full pt-2 z-50 w-64 max-w-[calc(100vw-2rem)] normal-case tracking-normal font-normal"
      >
        <div class="rounded-2xl bg-cream border border-border-warm shadow-xl overflow-hidden text-forest">
          <!-- Member Summary Strip -->
          <div class="bg-sand/75 px-4 py-3.5 border-b border-border-warm flex items-center gap-3">
            <span class="w-9 h-9 rounded-full bg-forest text-cream font-display text-sm flex items-center justify-center shrink-0">
              {{ userInitials }}
            </span>
            <div class="min-w-0 flex-1">
              <p class="text-sm font-semibold text-forest truncate leading-snug">{{ user.name }}</p>
              <p class="text-[11px] text-forest/65 truncate">{{ user.email }}</p>
              <span class="inline-block mt-1 rounded-full bg-cream border border-border-warm px-2 py-0.5 text-[10px] font-semibold text-terracotta-dark">
                {{ user.rootsPoints }} Roots
              </span>
            </div>
          </div>

          <!-- Account Action Links -->
          <div class="p-1.5 space-y-0.5 text-[13px]">
            <RouterLink
              to="/account"
              role="menuitem"
              class="flex items-center gap-2.5 rounded-xl px-3 py-2 text-forest hover:bg-sand transition-colors"
              @click="closeNow"
            >
              <svg class="w-4 h-4 shrink-0 text-forest/70" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="4" />
                <path stroke-linecap="round" d="M4 20c1.8-4 14.2-4 16 0" />
              </svg>
              <span class="font-medium">{{ t('nav.accountDetails') }}</span>
            </RouterLink>

            <RouterLink
              to="/account?tab=orders"
              role="menuitem"
              class="flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-forest hover:bg-sand transition-colors"
              @click="closeNow"
            >
              <span class="flex items-center gap-2.5">
                <svg class="w-4 h-4 shrink-0 text-forest/70" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Zm0 0L12 12m0 0 8-4.5M12 12v9" />
                </svg>
                <span>{{ t('nav.myOrders') }}</span>
              </span>
              <span class="rounded-full bg-sand px-2 py-0.5 text-[11px] font-semibold text-forest/70 tabular-nums">
                {{ mockOrders.length }}
              </span>
            </RouterLink>

            <RouterLink
              to="/account?tab=wishlist"
              role="menuitem"
              class="flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-forest hover:bg-sand transition-colors"
              @click="closeNow"
            >
              <span class="flex items-center gap-2.5">
                <svg class="w-4 h-4 shrink-0 text-forest/70" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 20.5s-7-4.6-9.2-8.7C1.1 8.6 3.2 5 6.8 5c2 0 3.7 1 5.2 2.7C13.5 6 15.2 5 17.2 5c3.6 0 5.7 3.6 4 6.8-2.2 4.1-9.2 8.7-9.2 8.7Z"
                  />
                </svg>
                <span>{{ t('nav.myWishlist') }}</span>
              </span>
              <span class="rounded-full bg-sand px-2 py-0.5 text-[11px] font-semibold text-forest/70 tabular-nums">
                {{ wishlistIds.length }}
              </span>
            </RouterLink>

            <RouterLink
              to="/subscriptions"
              role="menuitem"
              class="flex items-center gap-2.5 rounded-xl px-3 py-2 text-forest hover:bg-sand transition-colors"
              @click="closeNow"
            >
              <svg class="w-4 h-4 shrink-0 text-forest/70" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 20V9m0 0C12 5.2 8.5 3.2 4.5 4.2c0 4.3 2.5 6.8 7.5 4.8Zm0 0c0-3.3 3-5.2 7-4.2 0 3.8-2 5.8-7 4.2Z" />
              </svg>
              <span>{{ t('nav.mySubscriptions') }}</span>
            </RouterLink>
          </div>

          <!-- Sign Out Action -->
          <div class="border-t border-border-warm p-1.5">
            <button
              type="button"
              role="menuitem"
              class="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-berry hover:bg-berry/10 transition-colors cursor-pointer"
              @click="handleSignOut"
            >
              <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4" />
              </svg>
              <span>{{ t('auth.signOut') }}</span>
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>
