<script setup>
import { ref, computed } from 'vue'
import { useI18n } from '@/composables/useI18n'
import { pdpReviewSummary } from '@/data/catalogData'

const props = defineProps({
  totalReviews: {
    type: Number,
    default: pdpReviewSummary.total,
  },
  averageRating: {
    type: Number,
    default: pdpReviewSummary.average,
  },
})

const { t, tr } = useI18n()

const displayAverage = computed(() => props.averageRating ?? pdpReviewSummary.average)
const displayTotal = computed(() => props.totalReviews ?? pdpReviewSummary.total)

const activeFilter = ref('All Reviews')
const query = ref('')

const localizedReviews = computed(() => {
  const list = t('reviewsList')
  return pdpReviewSummary.reviews.map((rev, idx) => ({
    ...rev,
    title: list?.[idx]?.title || rev.title,
    body: list?.[idx]?.body || rev.body,
  }))
})

const filteredReviews = computed(() => {
  return localizedReviews.value.filter((rev) => {
    const matchesTag = activeFilter.value === 'All Reviews' || rev.tag === activeFilter.value
    const q = query.value.trim().toLowerCase()
    const matchesQuery =
      !q || rev.title.toLowerCase().includes(q) || rev.body.toLowerCase().includes(q)
    return matchesTag && matchesQuery
  })
})
</script>

<template>
  <section id="pdp-reviews" class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-14 border-t border-border-warm">
    <h2 class="font-display font-normal text-3xl sm:text-[38px] text-forest mb-8">
      {{ t('pdp.reviewsLink') }}
    </h2>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
      <!-- Score & Distribution -->
      <div class="lg:col-span-4 rounded-2xl bg-sand p-6 space-y-4">
        <div class="flex items-baseline gap-3">
          <span class="font-display text-4xl text-forest">{{ displayAverage }}</span>
          <div>
            <div class="text-terracotta text-sm">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <p class="text-xs text-forest/70">{{ t('pdp.basedOn') }} {{ displayTotal }} {{ t('pdp.reviewsWord') }}</p>
          </div>
        </div>

        <div class="space-y-1.5">
          <div v-for="row in pdpReviewSummary.distribution" :key="row.stars" class="flex items-center gap-2 text-xs">
            <span class="w-8 text-forest/75">{{ row.stars }}&#9733;</span>
            <div class="flex-1 h-2 rounded-full bg-cream overflow-hidden">
              <div class="h-full bg-terracotta rounded-full" :style="{ width: `${row.percent}%` }" />
            </div>
            <span class="w-9 text-right text-forest/65">{{ row.percent }}%</span>
          </div>
        </div>
      </div>

      <!-- Filter Pills, Search & Cards -->
      <div class="lg:col-span-8 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap gap-2">
            <button
              v-for="pill in pdpReviewSummary.filterPills"
              :key="pill"
              type="button"
              class="rounded-full px-4 py-1.5 text-xs font-medium border transition-colors cursor-pointer"
              :class="
                activeFilter === pill
                  ? 'bg-forest text-cream border-forest'
                  : 'bg-cream text-forest border-border-warm hover:border-forest/40'
              "
              @click="activeFilter = pill"
            >
              {{ tr(pill) }}
            </button>
          </div>

          <input
            v-model="query"
            type="search"
            :placeholder="t('pdp.searchReviews')"
            class="w-full sm:w-56 h-9 rounded-full bg-white border border-border-warm px-4 text-xs text-forest focus:outline-none focus:border-forest/40"
          />
        </div>

        <div v-if="!filteredReviews.length" class="rounded-xl bg-sand p-6 text-center text-sm text-forest/75">
          {{ t('pdp.noReviews') }}
        </div>

        <div v-else class="space-y-4">
          <article
            v-for="rev in filteredReviews"
            :key="rev.id"
            class="rounded-2xl bg-sand/70 border border-border-warm p-5"
          >
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div class="flex items-center gap-2">
                <span class="text-terracotta text-xs">
                  <span v-for="n in rev.rating" :key="n">&#9733;</span>
                </span>
                <span class="text-xs font-semibold">{{ rev.author }}</span>
                <span v-if="rev.verified" class="rounded-full bg-sage px-2 py-0.5 text-[11px] font-semibold text-sage-text">
                  {{ t('pdp.verifiedBuyer') }}
                </span>
              </div>
              <span class="text-[12px] text-forest/60">{{ rev.location }} &middot; {{ rev.date }}</span>
            </div>
            <h3 class="text-sm font-semibold text-forest mb-1">{{ rev.title }}</h3>
            <p class="text-sm font-light text-forest/80 leading-relaxed">{{ rev.body }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
