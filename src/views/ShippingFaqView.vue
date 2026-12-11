<script setup>
import { ref } from 'vue'
import { useI18n } from '@/composables/useI18n'
import { packagingSteps, shippingFaqs } from '@/data/pagesData'

const { t } = useI18n()
const openIdx = ref(0)
</script>

<template>
  <main class="bg-cream text-forest min-h-screen">
    <!-- Hero Banner -->
    <section class="bg-forest text-cream py-14 px-6 text-center">
      <div class="mx-auto max-w-2xl space-y-3">
        <span class="text-[12px] font-semibold tracking-[0.18em] uppercase text-sage">
          CAREFULLY PACKED &amp; GUARANTEED
        </span>
        <h1 class="font-display font-normal text-4xl sm:text-5xl">{{ t('pages.shippingTitle') }}</h1>
        <p class="text-sm sm:text-base font-light text-cream/85">
          Every living plant travels in custom protective sleeves backed by our 30 Day Happiness Guarantee.
        </p>
        <a
          href="#shipping-faq"
          class="inline-block mt-2 rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-7 py-2.5 text-xs font-semibold transition-colors"
        >
          Shipping FAQ
        </a>
      </div>
    </section>

    <!-- 3-Item Summary Strip -->
    <section class="bg-sand border-b border-border-warm py-6 px-4">
      <div class="mx-auto max-w-[1120px] grid grid-cols-1 sm:grid-cols-3 gap-4 text-center text-xs sm:text-sm font-medium">
        <div>30 Day Happiness Guarantee</div>
        <div>$9 Standard Nursery Shipping</div>
        <div>Insulated Cold-Weather Packing</div>
      </div>
    </section>

    <!-- 4-Step Prepared for the Journey -->
    <section class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-14">
      <h2 class="font-display text-3xl sm:text-4xl text-center mb-10">Prepared for the journey</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div v-for="item in packagingSteps" :key="item.step" class="rounded-2xl bg-sand p-6 space-y-2">
          <span class="font-display text-3xl text-terracotta-dark">{{ item.step }}</span>
          <h3 class="font-display text-2xl">{{ item.title }}</h3>
          <p class="text-sm font-light text-forest/80 leading-relaxed">{{ item.body }}</p>
        </div>
      </div>
    </section>

    <!-- FAQ Accordions -->
    <section id="shipping-faq" class="mx-auto max-w-[900px] px-4 sm:px-8 pb-16">
      <h2 class="font-display text-3xl text-center mb-8">Shipping Frequently Asked Questions</h2>
      <div class="divide-y divide-border-warm rounded-2xl bg-sand/55 border border-border-warm p-4 sm:p-6">
        <div v-for="(faq, idx) in shippingFaqs" :key="faq.q" class="py-4 first:pt-0 last:pb-0">
          <button
            type="button"
            class="w-full flex items-center justify-between gap-4 text-left text-sm font-semibold cursor-pointer"
            @click="openIdx = openIdx === idx ? -1 : idx"
          >
            <span>{{ faq.q }}</span>
            <span class="text-lg shrink-0">{{ openIdx === idx ? '−' : '+' }}</span>
          </button>
          <p v-show="openIdx === idx" class="mt-2 text-sm font-light text-forest/80 leading-relaxed">
            {{ faq.a }}
          </p>
        </div>
      </div>
    </section>
  </main>
</template>
