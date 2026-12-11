<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useShopStore } from '@/stores/shop'
import { useI18n } from '@/composables/useI18n'
import { footerColumns } from '@/data/homeData'
import { collectionRouteForLabel } from '@/utils/collectionRoute'

const shopStore = useShopStore()
const { t, tr } = useI18n()
const { newsletterSubscribed } = storeToRefs(shopStore)

function colHeadingLabel(heading) {
  const map = { Shop: 'footer.shop', Learn: 'footer.learn', Help: 'footer.help' }
  return map[heading] ? t(map[heading]) : heading
}

const email = ref('')
const chatOpen = ref(false)
const socialNames = ['Facebook', 'X', 'Pinterest', 'Instagram', 'TikTok', 'LinkedIn', 'YouTube']

function handleSubscribe() {
  if (shopStore.subscribeNewsletter(email.value.trim())) {
    email.value = ''
  }
}

function handleSocialClick(social) {
  shopStore.showToast(t('toasts.socialPreview').replace('{name}', social))
}
</script>

<template>
  <footer>
    <!-- Section 19: Newsletter Signup Bar -->
    <section class="bg-cream border-t border-border-warm py-10">
      <div class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div class="text-center lg:text-left">
          <h2 class="font-display font-normal text-2xl sm:text-[30px] text-forest">{{ t('footer.growRoots') }}</h2>
          <p class="text-sm font-light text-forest/75">
            {{ t('footer.growRootsSub') }}
          </p>
        </div>

        <form class="w-full max-w-md flex items-center" @submit.prevent="handleSubscribe">
          <input
            v-model="email"
            type="email"
            required
            :disabled="newsletterSubscribed"
            :placeholder="newsletterSubscribed ? t('footer.subscribedPlaceholder') : t('footer.emailPlaceholder')"
            aria-label="Email address"
            class="flex-1 min-w-0 h-11 rounded-l-full bg-white border border-r-0 border-border-warm px-4 sm:px-5 text-sm text-forest placeholder:text-forest/45 focus:outline-none focus:border-forest/40 disabled:bg-sand/60"
          />
          <button
            type="submit"
            :disabled="newsletterSubscribed"
            class="h-11 rounded-r-full bg-terracotta hover:bg-terracotta-dark disabled:bg-olive text-cream px-4 sm:px-6 text-xs sm:text-sm font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {{ newsletterSubscribed ? t('footer.subscribed') : t('footer.subscribe') }}
          </button>
        </form>
      </div>
    </section>

    <!-- Section 20: 4-Column Warm-Linen Footer -->
    <section class="bg-linen text-ink pt-14 pb-10 border-t border-border-warm">
      <div class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10">
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-12 pb-12 border-b border-border-warm">
          <!-- Shop, Learn, Help Columns -->
          <div v-for="col in footerColumns" :key="col.heading">
            <h3 class="text-xs font-semibold tracking-[0.16em] uppercase text-forest mb-4">
              {{ colHeadingLabel(col.heading) }}
            </h3>
            <ul class="space-y-2">
              <li v-for="link in col.links" :key="link">
                <RouterLink
                  :to="collectionRouteForLabel(link)"
                  class="text-[14px] font-light text-ink/80 hover:text-terracotta-dark transition-colors"
                >
                  {{ tr(link) }}
                </RouterLink>
              </li>
            </ul>
          </div>

          <!-- Brand Monogram, Contact & Socials -->
          <div class="col-span-2 sm:col-span-3 lg:col-span-1 flex flex-col items-start">
            <div class="w-12 h-12 rounded-full border border-forest/30 flex items-center justify-center font-display text-lg tracking-wider text-forest mb-3">
              PL
            </div>
            <p class="text-sm font-medium text-forest">potolife.com / @potolife</p>
            <p class="text-[12px] font-semibold tracking-[0.16em] uppercase text-forest/60 mt-4 mb-1">
              {{ t('footer.getInTouch') }}
            </p>
            <a
              href="mailto:hello@potolife.com"
              class="text-sm text-forest underline underline-offset-4 hover:text-terracotta-dark transition-colors mb-5"
            >
              {{ t('footer.emailUs') }}
            </a>

            <div class="flex flex-wrap items-center gap-2">
              <button
                v-for="social in socialNames"
                :key="social"
                type="button"
                :aria-label="social"
                class="w-8 h-8 rounded-full border border-forest/20 flex items-center justify-center text-[11px] font-semibold text-forest hover:bg-forest hover:text-cream transition-colors cursor-pointer"
                @click="handleSocialClick(social)"
              >
                {{ social.slice(0, 2).toUpperCase() }}
              </button>
            </div>
          </div>
        </div>

        <p class="text-center text-xs font-light text-ink/65 pt-7">
          {{ t('footer.copyright') }}
        </p>
      </div>
    </section>

    <!-- Floating Support Chat FAB (Olive Green 60x60) -->
    <div class="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-3">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 translate-y-2 scale-95"
        enter-to-class="opacity-100 translate-y-0 scale-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0 scale-100"
        leave-to-class="opacity-0 translate-y-2 scale-95"
      >
        <div
          v-if="chatOpen"
          class="w-[min(18rem,calc(100vw-2rem))] rounded-2xl bg-cream border border-border-warm shadow-xl p-4 text-forest"
        >
          <div class="flex items-center justify-between mb-2">
            <p class="font-display text-lg">{{ t('footer.chatTitle') }}</p>
            <button
              type="button"
              aria-label="Close chat"
              class="text-forest/60 hover:text-forest text-lg leading-none cursor-pointer"
              @click="chatOpen = false"
            >
              &times;
            </button>
          </div>
          <p class="text-xs font-light text-forest/75 mb-3">
            {{ t('footer.chatBody') }}
          </p>
          <button
            type="button"
            class="w-full rounded-full bg-olive hover:bg-forest text-white py-2 text-xs font-semibold transition-colors cursor-pointer"
            @click="shopStore.showToast(t('toasts.chatConnected')); chatOpen = false"
          >
            {{ t('footer.chatBtn') }}
          </button>
        </div>
      </Transition>

      <button
        type="button"
        aria-label="Open customer support chat"
        class="w-13 h-13 sm:w-[60px] sm:h-[60px] rounded-full bg-olive hover:bg-forest text-white shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-105 cursor-pointer animate-float-slow"
        @click="chatOpen = !chatOpen"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V16H6.5A2.5 2.5 0 0 1 4 13.5v-7Z"
          />
        </svg>
      </button>
    </div>
  </footer>
</template>
