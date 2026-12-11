<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from '@/composables/useI18n'
import { testimonials, journalFeatured, journalLatest } from '@/data/homeData'
import PlantArt from './PlantArt.vue'

const { t, tr } = useI18n()

const activeReview = ref(1)

const localizedTestimonials = computed(() => {
  const list = t('testimonials')
  return testimonials.map((item, idx) => ({
    ...item,
    quote: list?.[idx]?.quote || item.quote,
    location: list?.[idx]?.location || item.location,
  }))
})

function localizePost(post) {
  const map = t('journalPage.articles')
  const ov = map && typeof map === 'object' ? map[post.slug] : null
  return {
    ...post,
    title: ov?.title || post.title,
    excerpt: ov?.excerpt || post.excerpt,
  }
}

const featuredPost = computed(() => localizePost(journalFeatured))
const latestPosts = computed(() => journalLatest.map(localizePost))
</script>

<template>
  <div>
    <!-- Section 17: Social Proof — What Our Customers Say -->
    <section class="reveal-section bg-sand py-14 lg:py-[68px]">
      <div class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10">
        <h2 class="font-display font-normal text-3xl sm:text-[38px] text-forest text-center mb-10">
          {{ t('home.customerSay') }}
        </h2>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch lg:items-center">
          <button
            v-for="(item, idx) in localizedTestimonials"
            :key="item.id"
            type="button"
            class="text-left rounded-2xl p-5 sm:p-7 transition-all duration-400 cursor-pointer border"
            :class="
              idx === activeReview
                ? 'bg-cream border-border-warm shadow-lg lg:-translate-y-2 lg:scale-[1.03]'
                : 'bg-cream/65 border-transparent hover:bg-cream/90'
            "
            @click="activeReview = idx"
          >
            <div class="flex items-center gap-0.5 text-terracotta text-sm mb-4" aria-label="5 out of 5 stars">
              <span v-for="n in item.rating" :key="n">&#9733;</span>
            </div>
            <p class="text-base font-light text-forest leading-relaxed mb-6">
              &ldquo;{{ item.quote }}&rdquo;
            </p>
            <div class="pt-4 border-t border-border-warm flex flex-wrap items-center justify-between gap-2 text-xs">
              <div class="min-w-0">
                <p class="font-semibold text-forest">{{ item.author }}</p>
                <p class="text-forest/60">{{ item.location }}</p>
              </div>
              <span class="rounded-full bg-sand px-3 py-1 text-[11px] sm:text-[12px] font-medium text-forest/80 max-w-full truncate">
                {{ item.plant }}
              </span>
            </div>
          </button>
        </div>

        <!-- 3-Dot Pagination -->
        <div class="flex items-center justify-center gap-2.5 mt-8">
          <button
            v-for="(item, idx) in localizedTestimonials"
            :key="item.id"
            type="button"
            :aria-label="`Highlight testimonial ${idx + 1}`"
            class="h-2 rounded-full transition-all duration-300 cursor-pointer"
            :class="idx === activeReview ? 'w-7 bg-forest' : 'w-2 bg-forest/30 hover:bg-forest/55'"
            @click="activeReview = idx"
          />
        </div>
      </div>
    </section>

    <!-- Section 18: Editorial Blog — From the journal -->
    <section id="journal" class="reveal-section mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-14 lg:py-[68px]">
      <div class="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 mb-8 lg:mb-10">
        <h2 class="font-display font-normal text-2xl sm:text-[38px] text-forest">{{ t('home.fromJournal') }}</h2>
        <RouterLink
          to="/journal"
          class="text-xs sm:text-sm font-medium text-forest underline underline-offset-4 hover:text-terracotta-dark transition-colors whitespace-nowrap shrink-0"
        >
          {{ t('home.viewAll') }}
        </RouterLink>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        <!-- Featured Article (Left) -->
        <article class="lg:col-span-7 group flex flex-col">
          <RouterLink :to="`/journal/${featuredPost.slug}`" class="block rounded-2xl overflow-hidden aspect-[16/10] bg-sand mb-5">
            <div class="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
              <PlantArt :art="featuredPost.art" :alt="featuredPost.title" />
            </div>
          </RouterLink>
          <span class="text-[12px] font-semibold tracking-[0.16em] uppercase text-terracotta-dark mb-2">
            {{ tr(featuredPost.tag) }} &middot; {{ tr(featuredPost.readTime) }}
          </span>
          <h3 class="font-display font-normal text-2xl sm:text-[32px] leading-snug text-forest mb-3 group-hover:text-terracotta-dark transition-colors">
            <RouterLink :to="`/journal/${featuredPost.slug}`">{{ featuredPost.title }}</RouterLink>
          </h3>
          <p class="text-base font-light text-forest/75 leading-relaxed max-w-xl">
            {{ featuredPost.excerpt }}
          </p>
        </article>

        <!-- Latest Posts (Right Compact List) -->
        <div class="lg:col-span-5 flex flex-col justify-between">
          <p class="text-xs font-semibold tracking-[0.16em] uppercase text-forest/60 mb-4">{{ t('home.latestPosts') }}</p>
          <div class="divide-y divide-border-warm flex-1 flex flex-col justify-between">
            <article
              v-for="post in latestPosts"
              :key="post.slug"
              class="group py-4 first:pt-0 last:pb-0 flex items-center gap-4"
            >
              <RouterLink :to="`/journal/${post.slug}`" class="w-20 h-20 rounded-xl overflow-hidden bg-sand shrink-0 block">
                <div class="h-full w-full transition-transform duration-500 group-hover:scale-105">
                  <PlantArt :art="post.art" :alt="post.title" />
                </div>
              </RouterLink>
              <div class="min-w-0">
                <span class="text-[11px] font-semibold tracking-[0.14em] uppercase text-forest/60">
                  {{ tr(post.tag) }} &middot; {{ tr(post.readTime) }}
                </span>
                <h4 class="text-sm sm:text-base font-medium text-forest leading-snug mt-1 group-hover:text-terracotta-dark transition-colors">
                  <RouterLink :to="`/journal/${post.slug}`">{{ post.title }}</RouterLink>
                </h4>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
