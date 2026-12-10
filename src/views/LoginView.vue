<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useShopStore } from '@/stores/shop'
import { useI18n } from '@/composables/useI18n'
import PlantArt from '@/components/PlantArt.vue'
import LanguageToggle from '@/components/LanguageToggle.vue'

const route = useRoute()
const router = useRouter()
const shopStore = useShopStore()
const { t } = useI18n()
const { user, isLoggedIn, mockOrders, wishlistIds } = storeToRefs(shopStore)

const mode = ref('login') // 'login' | 'register' | 'forgot'
const showPassword = ref(false)
const rememberMe = ref(true)
const errorMsg = ref('')
const resetSent = ref(false)

const form = ref({
  name: '',
  email: '',
  password: '',
})

const firstName = computed(() => user.value?.name?.split(' ')[0] || 'Friend')

function handleBack() {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/')
  }
}

function switchMode(next) {
  mode.value = next
  errorMsg.value = ''
  resetSent.value = false
}

function handleLogin() {
  errorMsg.value = ''
  const ok = shopStore.login(form.value.email, form.value.password)
  if (!ok) errorMsg.value = t('auth.errInvalidLogin')
}

function handleRegister() {
  errorMsg.value = ''
  const ok = shopStore.register(form.value.name, form.value.email, form.value.password)
  if (!ok) errorMsg.value = t('auth.errInvalidRegister')
}

function handleForgot() {
  errorMsg.value = ''
  if (shopStore.resetPassword(form.value.email)) {
    resetSent.value = true
  } else {
    errorMsg.value = t('auth.errInvalidEmail')
  }
}

function demoLogin() {
  shopStore.login('maya.lin@potolife.com', 'demopass123')
}

watch(
  () => route.query.mode,
  (qMode) => {
    if (qMode === 'register' || qMode === 'forgot') mode.value = qMode
    else mode.value = 'login'
  },
  { immediate: true },
)
</script>

<template>
  <main class="min-h-screen w-full bg-cream text-forest flex flex-col">
    <!-- Minimal Standalone Top Bar with Back Button -->
    <header class="w-full px-6 sm:px-10 h-16 flex items-center justify-between border-b border-border-warm bg-cream/90 backdrop-blur-xs sticky top-0 z-30">
      <button
        type="button"
        class="inline-flex items-center gap-2 rounded-full border border-border-warm bg-white px-4 py-1.5 text-xs font-semibold text-forest hover:bg-forest hover:text-cream hover:border-forest transition-colors cursor-pointer"
        @click="handleBack"
      >
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="m15 18-6-6 6-6" />
        </svg>
        <span>{{ t('auth.back') }}</span>
      </button>

      <RouterLink
        to="/"
        class="font-display font-normal text-xl sm:text-2xl tracking-[0.18em] text-forest uppercase hover:opacity-75 transition-opacity"
      >
        POTOLIFE
      </RouterLink>

      <div class="flex items-center gap-3">
        <LanguageToggle />
        <RouterLink
          to="/collections/all-plants"
          class="hidden sm:inline text-xs font-medium text-forest/70 hover:text-forest underline underline-offset-4"
        >
          {{ t('nav.shopAllPlants') }}
        </RouterLink>
      </div>
    </header>

    <!-- Logged-In Member Account Dashboard (Full Page) -->
    <section v-if="isLoggedIn" class="flex-1 mx-auto w-full max-w-[1040px] px-6 sm:px-10 py-12 space-y-8">
      <div class="rounded-2xl bg-sand border border-border-warm p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div class="space-y-1.5">
          <span class="inline-block rounded-full bg-sage px-3 py-0.5 text-[12px] font-semibold text-sage-text">
            {{ user.tier === 'Seedling Member' ? t('auth.tierSeedling') : t('auth.tierMember') }}
          </span>
          <h1 class="font-display font-normal text-3xl sm:text-4xl">{{ t('auth.welcomeBack') }}, {{ firstName }}</h1>
          <p class="text-sm font-light text-forest/75">{{ user.email }}</p>
        </div>

        <div class="flex flex-wrap items-center gap-4">
          <div class="rounded-2xl bg-cream px-5 py-3 text-center border border-border-warm">
            <p class="text-[12px] uppercase tracking-wider text-forest/60">Garden Club</p>
            <p class="font-display text-2xl text-terracotta-dark">{{ user.rootsPoints }} Roots</p>
          </div>
          <button
            type="button"
            class="rounded-full border border-forest/35 px-6 py-2.5 text-xs font-semibold hover:bg-forest hover:text-cream transition-colors cursor-pointer"
            @click="shopStore.logout()"
          >
            {{ t('auth.signOut') }}
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div class="md:col-span-7 rounded-2xl bg-sand/60 border border-border-warm p-6 space-y-4">
          <h2 class="font-display text-2xl">{{ t('auth.orderHistory') }}</h2>
          <div class="divide-y divide-border-warm">
            <div v-for="order in mockOrders" :key="order.id" class="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between text-sm">
              <div>
                <p class="font-semibold">#{{ order.id }}</p>
                <p class="text-xs text-forest/65">{{ order.date }} &middot; {{ order.itemsCount }} {{ t('auth.itemsWord') }}</p>
              </div>
              <div class="text-right">
                <span class="inline-block rounded-full bg-sage/60 px-2.5 py-0.5 text-[12px] font-medium text-sage-text">
                  {{ order.status === 'Delivered' ? t('auth.statusDelivered') : order.status }}
                </span>
                <p class="font-semibold mt-1">${{ order.total.toFixed(2) }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="md:col-span-5 rounded-2xl bg-sand/60 border border-border-warm p-6 space-y-4">
          <h2 class="font-display text-2xl">{{ t('auth.shortcuts') }}</h2>
          <div class="flex flex-col gap-2.5 text-sm">
            <RouterLink
              to="/garden-club"
              class="rounded-xl bg-cream border border-border-warm px-4 py-3 flex items-center justify-between hover:border-forest transition-colors"
            >
              <span>{{ t('auth.savedWishlist') }}</span>
              <span class="font-semibold text-terracotta-dark">{{ wishlistIds.length }} &rsaquo;</span>
            </RouterLink>
            <RouterLink
              to="/subscriptions"
              class="rounded-xl bg-cream border border-border-warm px-4 py-3 flex items-center justify-between hover:border-forest transition-colors"
            >
              <span>{{ t('auth.manageSubs') }}</span>
              <span>&rsaquo;</span>
            </RouterLink>
            <RouterLink
              to="/collections/all-plants"
              class="rounded-xl bg-cream border border-border-warm px-4 py-3 flex items-center justify-between hover:border-forest transition-colors"
            >
              <span>{{ t('nav.shopAllPlants') }}</span>
              <span>&rsaquo;</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Full-Screen Standalone Guest Auth Experience -->
    <section v-else class="flex-1 grid grid-cols-1 lg:grid-cols-12">
      <!-- Left Full-Height Botanical Editorial Showcase -->
      <div class="hidden lg:flex lg:col-span-5 bg-forest text-cream p-12 flex-col justify-between relative overflow-hidden">
        <div class="relative z-10 space-y-3 max-w-md">
          <span class="text-[12px] font-semibold tracking-[0.18em] uppercase text-sage">
            POTOLIFE &middot; THE GARDEN CLUB
          </span>
          <h2 class="font-display font-normal text-4xl leading-snug">
            {{ t('auth.promoHeading') }}
          </h2>
          <p class="text-sm font-light text-cream/85 leading-relaxed">
            {{ t('auth.promoBody') }}
          </p>
        </div>

        <div class="relative z-10 my-8 aspect-[4/3] rounded-2xl overflow-hidden bg-cream/10 ring-1 ring-white/10">
          <PlantArt art="living-room" alt="Indoor plant sanctuary" />
        </div>

        <ul class="relative z-10 space-y-2 text-xs text-cream/90">
          <li v-for="perk in t('auth.perks')" :key="perk">&check; {{ perk }}</li>
        </ul>
      </div>

      <!-- Right Spacious Centered Auth Form -->
      <div class="lg:col-span-7 flex items-center justify-center p-6 sm:p-12 lg:p-16">
        <div class="w-full max-w-md space-y-6">
          <!-- Mode Tabs -->
          <div v-if="mode !== 'forgot'" class="flex gap-8 border-b border-border-warm">
            <button
              type="button"
              class="pb-3 text-sm font-semibold border-b-2 transition-colors cursor-pointer"
              :class="mode === 'login' ? 'border-forest text-forest' : 'border-transparent text-forest/50 hover:text-forest'"
              @click="switchMode('login')"
            >
              {{ t('auth.signIn') }}
            </button>
            <button
              type="button"
              class="pb-3 text-sm font-semibold border-b-2 transition-colors cursor-pointer"
              :class="mode === 'register' ? 'border-forest text-forest' : 'border-transparent text-forest/50 hover:text-forest'"
              @click="switchMode('register')"
            >
              {{ t('auth.createAccount') }}
            </button>
          </div>

          <!-- Sign In Form -->
          <form v-if="mode === 'login'" class="space-y-4" @submit.prevent="handleLogin">
            <div>
              <h1 class="font-display font-normal text-3xl sm:text-4xl mb-1">{{ t('auth.welcomeBack') }}</h1>
              <p class="text-sm font-light text-forest/70">{{ t('auth.signInSub') }}</p>
            </div>

            <div class="space-y-3 pt-2">
              <label class="block">
                <span class="text-xs font-medium text-forest/80 block mb-1.5">{{ t('auth.email') }}</span>
                <input
                  v-model="form.email"
                  type="email"
                  required
                  autocomplete="email"
                  placeholder="you@example.com"
                  class="w-full h-11 rounded-full bg-white border border-border-warm px-5 text-sm focus:outline-none focus:border-forest"
                />
              </label>

              <label class="block">
                <span class="text-xs font-medium text-forest/80 block mb-1.5">{{ t('auth.password') }}</span>
                <div class="relative">
                  <input
                    v-model="form.password"
                    :type="showPassword ? 'text' : 'password'"
                    required
                    autocomplete="current-password"
                    placeholder="••••••••"
                    class="w-full h-11 rounded-full bg-white border border-border-warm pl-5 pr-16 text-sm focus:outline-none focus:border-forest"
                  />
                  <button
                    type="button"
                    class="absolute right-4 top-1/2 -translate-y-1/2 text-[12px] font-semibold text-forest/65 hover:text-forest cursor-pointer"
                    @click="showPassword = !showPassword"
                  >
                    {{ showPassword ? t('auth.hide') : t('auth.show') }}
                  </button>
                </div>
              </label>
            </div>

            <div class="flex items-center justify-between text-xs pt-1">
              <label class="flex items-center gap-2 cursor-pointer text-forest/80">
                <input v-model="rememberMe" type="checkbox" class="accent-forest h-4 w-4" />
                <span>{{ t('auth.keepSignedIn') }}</span>
              </label>
              <button
                type="button"
                class="underline text-forest/75 hover:text-terracotta-dark cursor-pointer"
                @click="switchMode('forgot')"
              >
                {{ t('auth.forgotPassword') }}
              </button>
            </div>

            <p v-if="errorMsg" class="text-xs font-medium text-berry">{{ errorMsg }}</p>

            <button
              type="submit"
              class="w-full rounded-full bg-terracotta hover:bg-terracotta-dark text-cream py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              {{ t('auth.signInBtn') }}
            </button>

            <div class="relative py-2 flex items-center">
              <div class="flex-1 border-t border-border-warm" />
              <span class="px-3 text-xs text-forest/55">{{ t('auth.orPreview') }}</span>
              <div class="flex-1 border-t border-border-warm" />
            </div>

            <button
              type="button"
              class="w-full rounded-full border border-forest/35 hover:bg-forest hover:text-cream py-3 text-xs font-semibold transition-colors cursor-pointer"
              @click="demoLogin"
            >
              {{ t('auth.demoBtn') }}
            </button>
          </form>

          <!-- Create Account Form -->
          <form v-else-if="mode === 'register'" class="space-y-4" @submit.prevent="handleRegister">
            <div>
              <h1 class="font-display font-normal text-3xl sm:text-4xl mb-1">{{ t('auth.createTitle') }}</h1>
              <p class="text-sm font-light text-forest/70">{{ t('auth.createSub') }}</p>
            </div>

            <div class="space-y-3 pt-2">
              <label class="block">
                <span class="text-xs font-medium text-forest/80 block mb-1.5">{{ t('auth.fullName') }}</span>
                <input
                  v-model="form.name"
                  type="text"
                  required
                  autocomplete="name"
                  placeholder="Maya Lin"
                  class="w-full h-11 rounded-full bg-white border border-border-warm px-5 text-sm focus:outline-none focus:border-forest"
                />
              </label>

              <label class="block">
                <span class="text-xs font-medium text-forest/80 block mb-1.5">{{ t('auth.email') }}</span>
                <input
                  v-model="form.email"
                  type="email"
                  required
                  autocomplete="email"
                  placeholder="you@example.com"
                  class="w-full h-11 rounded-full bg-white border border-border-warm px-5 text-sm focus:outline-none focus:border-forest"
                />
              </label>

              <label class="block">
                <span class="text-xs font-medium text-forest/80 block mb-1.5">{{ t('auth.passwordHint') }}</span>
                <input
                  v-model="form.password"
                  :type="showPassword ? 'text' : 'password'"
                  required
                  minlength="6"
                  autocomplete="new-password"
                  placeholder="••••••••"
                  class="w-full h-11 rounded-full bg-white border border-border-warm px-5 text-sm focus:outline-none focus:border-forest"
                />
              </label>
            </div>

            <p v-if="errorMsg" class="text-xs font-medium text-berry">{{ errorMsg }}</p>

            <button
              type="submit"
              class="w-full rounded-full bg-terracotta hover:bg-terracotta-dark text-cream py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              {{ t('auth.createBtn') }}
            </button>
          </form>

          <!-- Reset Password Form -->
          <form v-else class="space-y-4" @submit.prevent="handleForgot">
            <div>
              <h1 class="font-display font-normal text-3xl sm:text-4xl mb-1">{{ t('auth.resetTitle') }}</h1>
              <p class="text-sm font-light text-forest/70">
                {{ t('auth.resetSub') }}
              </p>
            </div>

            <label class="block pt-2">
              <span class="text-xs font-medium text-forest/80 block mb-1.5">{{ t('auth.email') }}</span>
              <input
                v-model="form.email"
                type="email"
                required
                placeholder="you@example.com"
                class="w-full h-11 rounded-full bg-white border border-border-warm px-5 text-sm focus:outline-none focus:border-forest"
              />
            </label>

            <p v-if="errorMsg" class="text-xs font-medium text-berry">{{ errorMsg }}</p>
            <p v-if="resetSent" class="rounded-xl bg-sage/50 px-4 py-2.5 text-xs font-medium text-sage-text">
              {{ t('auth.resetSentMsg') }}
            </p>

            <div class="flex items-center gap-3 pt-1">
              <button
                type="submit"
                class="rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-8 py-3 text-sm font-semibold transition-colors cursor-pointer"
              >
                {{ t('auth.submit') }}
              </button>
              <button
                type="button"
                class="text-xs font-medium underline text-forest/75 hover:text-forest cursor-pointer"
                @click="switchMode('login')"
              >
                {{ t('auth.cancel') }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  </main>
</template>
