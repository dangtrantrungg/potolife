<script setup>
import { ref, computed } from 'vue'
import { useShopStore } from '@/stores/shop'
import { useI18n } from '@/composables/useI18n'
import { subscriptionPlans, subscriptionPillars, subscriptionFaqs } from '@/data/pagesData'
import PlantArt from '@/components/PlantArt.vue'

const shopStore = useShopStore()
const { t } = useI18n()
const selectedPlanId = ref(subscriptionPlans[0].id)
const cadence = ref('Every 3 Months')
const sendAsGift = ref(false)
const openFaq = ref(0)

const activePlan = computed(
  () => subscriptionPlans.find((p) => p.id === selectedPlanId.value) || subscriptionPlans[0],
)

function addSubscription() {
  shopStore.addToCart(
    {
      id: activePlan.value.id,
      slug: 'split-leaf-philodendron',
      name: activePlan.value.name,
      art: activePlan.value.art,
    },
    {
      size: cadence.value,
      sizeName: cadence.value,
      potStyle: sendAsGift.value ? 'Gift Subscription' : 'Seasonal Box',
      potColor: 'Nursery Pick',
      price: activePlan.value.firstBoxPrice,
      compareAt: activePlan.value.price,
    },
  )
  shopStore.cartDrawerOpen = true
}
</script>

<template>
  <main class="bg-cream text-forest min-h-screen">
    <!-- Hero Banner -->
    <section class="relative h-56 sm:h-64 bg-forest overflow-hidden flex items-center justify-center text-center px-6">
      <div class="absolute inset-0 opacity-40">
        <PlantArt art="unboxing" alt="Plant Subscriptions" />
      </div>
      <div class="relative z-10 max-w-2xl text-cream">
        <span class="text-[12px] font-semibold tracking-[0.18em] uppercase text-sage block mb-2">
          30% OFF YOUR FIRST BOX + FREE SHIPPING
        </span>
        <h1 class="font-display font-normal text-4xl sm:text-5xl mb-2">{{ t('pages.subTitle') }}</h1>
        <p class="text-sm sm:text-base font-light text-cream/85">
          {{ t('pages.subHero') }}
        </p>
      </div>
    </section>

    <!-- 5 Subscription Plans Grid -->
    <section class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-12">
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-5 mb-14">
        <button
          v-for="plan in subscriptionPlans"
          :key="plan.id"
          type="button"
          class="text-left rounded-2xl p-3.5 transition-all cursor-pointer border-2 flex flex-col justify-between"
          :class="selectedPlanId === plan.id ? 'bg-sand border-forest shadow-sm' : 'bg-sand/60 border-transparent hover:bg-sand'"
          @click="selectedPlanId = plan.id"
        >
          <div>
            <div class="relative aspect-square rounded-xl overflow-hidden bg-cream mb-3">
              <PlantArt :art="plan.art" :alt="plan.name" />
              <span class="absolute bottom-2 left-2 rounded px-2 py-0.5 text-[11px] font-semibold bg-berry text-cream">
                {{ plan.badge }}
              </span>
            </div>
            <h2 class="text-sm font-medium leading-snug mb-1">{{ plan.name }}</h2>
            <p class="text-xs font-light text-forest/70 mb-2">{{ plan.tagline }}</p>
          </div>
          <div class="flex items-baseline gap-2 text-xs pt-1">
            <span class="font-semibold">${{ plan.firstBoxPrice.toFixed(2) }}</span>
            <span class="line-through text-forest/45">${{ plan.price.toFixed(2) }}</span>
          </div>
        </button>
      </div>

      <!-- Featured Plan Buy Box -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center rounded-2xl bg-sand/60 border border-border-warm p-5 sm:p-10 mb-14">
        <div class="lg:col-span-5 aspect-square rounded-2xl overflow-hidden bg-cream">
          <PlantArt :art="activePlan.art" :alt="activePlan.name" />
        </div>
        <div class="lg:col-span-7 space-y-5">
          <span class="inline-block rounded px-2.5 py-0.5 text-xs font-semibold bg-berry text-cream">
            {{ activePlan.badge }}
          </span>
          <h2 class="font-display text-3xl sm:text-4xl">{{ activePlan.name }}</h2>
          <div class="flex items-baseline gap-3">
            <span class="text-2xl font-semibold">${{ activePlan.firstBoxPrice.toFixed(2) }}</span>
            <span class="line-through text-forest/45">${{ activePlan.price.toFixed(2) }}</span>
            <span class="text-xs text-forest/65">&middot; {{ activePlan.reviews }} reviews</span>
          </div>
          <p class="text-sm font-light text-forest/80 leading-relaxed">{{ activePlan.tagline }}</p>

          <!-- Cadence Pills -->
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider mb-2">Deliver every:</p>
            <div class="flex flex-wrap gap-2.5">
              <button
                v-for="opt in ['Every 3 Months', 'Every 6 Months']"
                :key="opt"
                type="button"
                class="rounded-full px-5 py-2 text-xs font-semibold border transition-colors cursor-pointer"
                :class="cadence === opt ? 'bg-forest text-cream border-forest' : 'bg-white border-border-warm'"
                @click="cadence = opt"
              >
                {{ opt }}
              </button>
            </div>
          </div>

          <label class="flex items-center gap-2 text-xs font-medium cursor-pointer">
            <input v-model="sendAsGift" type="checkbox" class="accent-forest h-4 w-4" />
            <span>Send as a gift (add custom gift message in cart)</span>
          </label>

          <button
            type="button"
            class="w-full sm:w-auto rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-8 sm:px-9 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 cursor-pointer"
            @click="addSubscription"
          >
            Add subscription to cart &mdash; ${{ activePlan.firstBoxPrice.toFixed(2) }}
          </button>

          <p class="text-xs text-forest/65">
            Free Shipping &middot; 30 Day Happiness Guarantee &middot; Skip or cancel anytime after 2 boxes.
          </p>
        </div>
      </div>

      <!-- Why a Plant Subscription -->
      <div class="text-center mb-14">
        <h2 class="font-display text-3xl mb-8">Why a plant subscription?</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="pillar in subscriptionPillars" :key="pillar.title" class="rounded-2xl bg-sand p-7 text-left">
            <h3 class="font-display text-2xl mb-2">{{ pillar.title }}</h3>
            <p class="text-sm font-light text-forest/80 leading-relaxed">{{ pillar.body }}</p>
          </div>
        </div>
      </div>

      <!-- FAQs -->
      <div class="max-w-3xl mx-auto">
        <h2 class="font-display text-3xl text-center mb-6">Subscription FAQs</h2>
        <div class="divide-y divide-border-warm rounded-2xl bg-sand/50 border border-border-warm p-4 sm:p-6">
          <div v-for="(faq, idx) in subscriptionFaqs" :key="faq.q" class="py-3.5 first:pt-0 last:pb-0">
            <button
              type="button"
              class="w-full flex items-center justify-between gap-4 text-left text-sm font-semibold cursor-pointer"
              @click="openFaq = openFaq === idx ? -1 : idx"
            >
              <span>{{ faq.q }}</span>
              <span class="text-lg shrink-0">{{ openFaq === idx ? '−' : '+' }}</span>
            </button>
            <p v-show="openFaq === idx" class="mt-2 text-sm font-light text-forest/80">{{ faq.a }}</p>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
