<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useShopStore } from '@/stores/shop'
import { useI18n } from '@/composables/useI18n'
import PlantArt from '@/components/PlantArt.vue'
import LanguageToggle from '@/components/LanguageToggle.vue'
import RegisterForm from '@/components/RegisterForm.vue'

const route = useRoute()
const router = useRouter()
const shopStore = useShopStore()
const { t } = useI18n()
const { isLoggedIn } = storeToRefs(shopStore)

const mode = ref('login') // 'login' | 'register' | 'forgot'
const showPassword = ref(false)
const rememberMe = ref(true)
const errorMsg = ref('')
const resetSent = ref(false)

const form = ref({
  email: '',
  password: '',
})

function resolveSafeRedirect() {
  const raw = typeof route.query.redirect === 'string' ? route.query.redirect : ''
  if (raw.startsWith('/') && !raw.startsWith('//') && !raw.startsWith('/account/login')) {
    return raw
  }
  return '/'
}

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
  isLoggedIn,
  (loggedIn) => {
    if (loggedIn) {
      router.replace(resolveSafeRedirect())
    }
  },
  { immediate: true },
)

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
  <main class="min-h-screen w-full bg-linen text-forest flex flex-col lg:h-screen lg:overflow-hidden">
    <!-- Minimal Borderless Top Bar -->
    <header class="w-full shrink-0 bg-linen/90 backdrop-blur-xs">
      <div class="mx-auto max-w-[1080px] px-3 sm:px-8 h-13 grid grid-cols-[1fr_auto_1fr] gap-2 items-center">
        <button
          type="button"
          class="justify-self-start group inline-flex items-center gap-1.5 sm:gap-2 py-1 text-xs font-medium text-forest/75 hover:text-forest transition-colors cursor-pointer whitespace-nowrap"
          @click="handleBack"
        >
          <svg
            class="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 12H5m0 0 6 6m-6-6 6-6" />
          </svg>
          <span>{{ t('auth.back') }}</span>
        </button>

        <RouterLink
          to="/"
          class="justify-self-center font-display font-normal text-lg sm:text-2xl tracking-[0.14em] sm:tracking-[0.2em] text-forest uppercase whitespace-nowrap hover:opacity-75 transition-opacity"
        >
          POTOLIFE
        </RouterLink>

        <div class="justify-self-end flex items-center">
          <LanguageToggle />
        </div>
      </div>
    </header>

    <!-- Framed Floating Split Card Auth Experience -->
    <section class="flex-1 min-h-0 flex items-center justify-center px-4 sm:px-8 pb-5 pt-1">
      <div
        class="w-full max-w-[1080px] lg:max-h-[calc(100vh-4.5rem)] rounded-[26px] bg-cream border border-border-warm shadow-[0_24px_70px_-24px_rgba(52,63,50,0.22)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
      >
        <!-- Left Full-Bleed Framed Botanical Editorial Photo -->
        <div class="lg:col-span-5 relative min-h-[190px] lg:min-h-[520px] bg-forest overflow-hidden">
          <div class="absolute inset-0">
            <PlantArt art="living-room" alt="Indoor plant sanctuary" />
          </div>
          <div class="absolute inset-0 bg-gradient-to-t from-[#1c241b]/90 via-[#222c20]/30 to-[#1c241b]/25" />

          <div class="relative z-10 h-full p-6 sm:p-8 flex flex-col justify-between gap-4 text-cream">
            <span class="inline-block w-fit rounded-full bg-cream/18 backdrop-blur-sm border border-cream/25 px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] uppercase text-cream">
              The Garden Club
            </span>

            <div class="space-y-3">
              <div class="space-y-1.5">
                <h2 class="font-display font-normal text-2xl xl:text-3xl leading-snug">
                  {{ t('auth.promoHeading') }}
                </h2>
                <p class="text-xs sm:text-sm font-light text-cream/85 leading-relaxed">
                  {{ t('auth.promoBody') }}
                </p>
              </div>

              <ul class="hidden lg:block pt-2.5 border-t border-cream/20 space-y-1 text-xs text-cream/90">
                <li v-for="perk in t('auth.perks')" :key="perk">&check; {{ perk }}</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Right Spacious Centered Auth Form -->
        <div class="lg:col-span-7 flex flex-col p-5 sm:p-7 lg:px-9 lg:py-6 lg:overflow-y-auto no-scrollbar">
          <div class="w-full m-auto space-y-3.5 transition-all duration-200" :class="mode === 'register' ? 'max-w-lg' : 'max-w-md'">
          <!-- Mode Tabs -->
          <div v-if="mode !== 'forgot'" class="flex gap-8 border-b border-border-warm">
            <button
              type="button"
              class="pb-2 text-sm font-semibold border-b-2 transition-colors cursor-pointer"
              :class="mode === 'login' ? 'border-forest text-forest' : 'border-transparent text-forest/50 hover:text-forest'"
              @click="switchMode('login')"
            >
              {{ t('auth.signIn') }}
            </button>
            <button
              type="button"
              class="pb-2 text-sm font-semibold border-b-2 transition-colors cursor-pointer"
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

            <div class="relative py-1 flex items-center">
              <div class="flex-1 border-t border-border-warm" />
              <span class="px-3 text-xs text-forest/55">{{ t('auth.orSocial') }}</span>
              <div class="flex-1 border-t border-border-warm" />
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                class="h-10 rounded-full bg-white border border-border-warm hover:border-forest flex items-center justify-center gap-2 text-xs font-semibold text-forest transition-colors cursor-pointer"
                @click="shopStore.socialLogin('google')"
              >
                <svg class="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.2.8 3.9 1.5l2.7-2.6C16.9 3.3 14.7 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12S6.7 21.6 12 21.6c6.9 0 9.2-4.8 9.2-7.3 0-.5-.1-.9-.1-1.3H12Z" />
                </svg>
                <span>{{ t('auth.continueGoogle') }}</span>
              </button>

              <button
                type="button"
                class="h-10 rounded-full bg-white border border-border-warm hover:border-forest flex items-center justify-center gap-2 text-xs font-semibold text-forest transition-colors cursor-pointer"
                @click="shopStore.socialLogin('facebook')"
              >
                <svg class="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#1877F2" d="M22 12a10 10 0 1 0-11.6 9.9v-7h-2.3V12h2.3V9.8c0-2.3 1.4-3.6 3.5-3.6 1 0 2 .2 2 .2v2.2h-1.1c-1.1 0-1.5.7-1.5 1.4V12h2.6l-.4 2.9h-2.2v7A10 10 0 0 0 22 12Z" />
                </svg>
                <span>{{ t('auth.continueFacebook') }}</span>
              </button>
            </div>

            <button
              type="button"
              class="w-full rounded-full border border-forest/35 hover:bg-forest hover:text-cream py-2.5 text-xs font-semibold transition-colors cursor-pointer"
              @click="demoLogin"
            >
              {{ t('auth.demoBtn') }}
            </button>
          </form>

          <!-- Create Account Form (2-Step Shopee/E-Commerce Flow) -->
          <RegisterForm v-else-if="mode === 'register'" />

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
      </div>
    </section>
  </main>
</template>
