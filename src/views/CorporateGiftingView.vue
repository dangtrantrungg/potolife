<script setup>
import { ref } from 'vue'
import { useShopStore } from '@/stores/shop'
import { useI18n } from '@/composables/useI18n'
import { corporateSteps } from '@/data/pagesData'
import PlantArt from '@/components/PlantArt.vue'

const shopStore = useShopStore()
const { t } = useI18n()
const form = ref({ name: '', company: '', email: '', qty: '25–100', notes: '' })
const submitted = ref(false)

function submitInquiry() {
  submitted.value = true
  shopStore.showToast('Corporate gifting inquiry received! Our team will follow up within 24h.')
}
</script>

<template>
  <main class="bg-cream text-forest min-h-screen py-12">
    <div class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 space-y-14">
      <!-- Hero Split -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-6 space-y-4">
          <span class="text-[12px] font-semibold tracking-[0.18em] uppercase text-forest/65 block">
            CORPORATE &amp; TEAM GIFTING
          </span>
          <h1 class="font-display font-normal text-4xl sm:text-5xl leading-[1.1]">
            {{ t('pages.corporateTitle') }}
          </h1>
          <p class="text-base font-light text-forest/80 leading-relaxed">
            Celebrate client milestones, remote onboarding, and holiday appreciation with engraved planters and
            multi-address doorstep delivery.
          </p>
          <a
            href="#corporate-form"
            class="inline-block rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-8 py-3 text-xs sm:text-sm font-semibold transition-colors"
          >
            Request Custom Quote
          </a>
        </div>
        <div class="lg:col-span-6 aspect-[16/10] rounded-2xl overflow-hidden bg-sand">
          <PlantArt art="gift-box" alt="Custom branded ceramic planter gift" />
        </div>
      </section>

      <!-- 3-Step Process -->
      <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div v-for="s in corporateSteps" :key="s.step" class="rounded-2xl bg-sand p-7 space-y-2">
          <span class="font-display text-3xl text-terracotta-dark">{{ s.step }}</span>
          <h2 class="font-display text-2xl">{{ s.title }}</h2>
          <p class="text-sm font-light text-forest/80">{{ s.body }}</p>
        </div>
      </section>

      <!-- Inquiry Form -->
      <section id="corporate-form" class="max-w-2xl mx-auto rounded-2xl bg-sand/70 border border-border-warm p-5 sm:p-8">
        <h2 class="font-display text-3xl text-center mb-6">Start Your Corporate Order</h2>
        <div v-if="submitted" class="text-center space-y-3 py-6">
          <p class="font-display text-2xl text-sage-text">Thank you, {{ form.name || 'Partner' }}!</p>
          <p class="text-sm font-light text-forest/80">
            Your custom quote request for {{ form.qty }} plants has been logged for preview.
          </p>
        </div>
        <form v-else class="space-y-4" @submit.prevent="submitInquiry">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              v-model="form.name"
              type="text"
              required
              placeholder="Your name"
              class="h-11 rounded-full bg-white border border-border-warm px-5 text-sm"
            />
            <input
              v-model="form.company"
              type="text"
              required
              placeholder="Company name"
              class="h-11 rounded-full bg-white border border-border-warm px-5 text-sm"
            />
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              v-model="form.email"
              type="email"
              required
              placeholder="Work email"
              class="h-11 rounded-full bg-white border border-border-warm px-5 text-sm"
            />
            <select
              v-model="form.qty"
              class="h-11 rounded-full bg-white border border-border-warm px-5 text-sm"
            >
              <option>10–25</option>
              <option>25–100</option>
              <option>100–500+</option>
            </select>
          </div>
          <textarea
            v-model="form.notes"
            rows="3"
            placeholder="Delivery timeline, custom logo engraving, or gift notes..."
            class="w-full rounded-2xl bg-white border border-border-warm p-4 text-sm"
          />
          <button
            type="submit"
            class="w-full rounded-full bg-forest hover:bg-terracotta-dark text-cream py-3 text-sm font-semibold transition-colors cursor-pointer"
          >
            Submit Gifting Inquiry
          </button>
        </form>
      </section>
    </div>
  </main>
</template>
