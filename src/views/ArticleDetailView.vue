<script setup>
import { ref, computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { journalArticles } from '@/data/pagesData'
import { catalogProducts } from '@/data/catalogData'
import { useShopStore } from '@/stores/shop'
import { useI18n } from '@/composables/useI18n'
import PlantArt from '@/components/PlantArt.vue'
import ProductCard from '@/components/ProductCard.vue'

const route = useRoute()
const shopStore = useShopStore()
const { newsletterSubscribed } = storeToRefs(shopStore)
const { t, tr } = useI18n()
const tocOpen = ref(false)
const promoEmail = ref('')

const baseArticle = computed(
  () => journalArticles.find((a) => a.slug === route.params.slug) || journalArticles[0],
)

function localizeArticle(item) {
  const map = t('journalPage.articles')
  const ov = map && typeof map === 'object' ? map[item.slug] : null
  return {
    ...item,
    title: ov?.title || item.title,
    excerpt: ov?.excerpt || item.excerpt,
    sections: ov?.sections || item.sections,
  }
}

const article = computed(() => localizeArticle(baseArticle.value))

const recommendedPlant = computed(
  () => catalogProducts.find((p) => p.slug === article.value.recommendedSlug) || catalogProducts[0],
)

const relatedArticles = computed(() =>
  journalArticles
    .filter((a) => a.slug !== article.value.slug)
    .slice(0, 3)
    .map(localizeArticle),
)

function copyArticleLink() {
  if (typeof navigator !== 'undefined' && navigator.clipboard && typeof window !== 'undefined') {
    navigator.clipboard.writeText(window.location.href).catch(() => {})
  }
  shopStore.showToast(t('toasts.linkCopied'))
}

function handleClaimDiscount() {
  if (shopStore.subscribeNewsletter(promoEmail.value, 15)) {
    promoEmail.value = ''
  }
}
</script>

<template>
  <main class="bg-cream text-forest min-h-screen">
    <!-- Sub-Bar -->
    <div class="bg-sand/85 border-b border-border-warm px-4 sm:px-8 py-2.5 text-xs flex items-center justify-between gap-3">
      <span class="min-w-0 truncate font-medium">{{ t('journalPage.subBarPrefix') }} &mdash; {{ article.title }}</span>
      <a href="#article-signup" class="shrink-0 font-semibold text-berry hover:underline">
        {{ t('journalPage.promoAnchor') }}
      </a>
    </div>

    <article class="mx-auto max-w-[920px] px-4 sm:px-8 py-10 space-y-8">
      <!-- Breadcrumbs -->
      <nav class="text-xs text-forest/65 flex items-center gap-2">
        <RouterLink to="/" class="hover:text-forest">{{ t('pdp.home') }}</RouterLink>
        <span>/</span>
        <RouterLink to="/journal" class="hover:text-forest">{{ t('pages.journalTitle') }}</RouterLink>
      </nav>

      <header class="space-y-4">
        <h1 class="font-display font-normal text-3xl sm:text-5xl leading-[1.12]">{{ article.title }}</h1>
        <div class="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-border-warm">
          <div class="flex items-center gap-3 text-xs">
            <span class="w-8 h-8 rounded-full bg-forest text-cream flex items-center justify-center font-semibold">
              {{ article.authorInitials }}
            </span>
            <div>
              <p class="font-semibold">{{ article.author }}</p>
              <p class="text-forest/60">{{ article.date }} &middot; {{ tr(article.readTime) }}</p>
            </div>
          </div>
          <div class="flex items-center gap-2 text-[12px] font-medium text-forest/70">
            <span>{{ t('journalPage.share') }}</span>
            <button type="button" class="underline cursor-pointer" @click="copyArticleLink">
              Facebook
            </button>
            <button type="button" class="underline cursor-pointer" @click="copyArticleLink">
              X
            </button>
            <button type="button" class="underline cursor-pointer" @click="copyArticleLink">
              Pinterest
            </button>
          </div>
        </div>
      </header>

      <!-- Hero Illustration -->
      <div class="aspect-[16/9] rounded-2xl overflow-hidden bg-sand">
        <PlantArt :art="article.art" :alt="article.title" />
      </div>

      <!-- Expandable Jump to Section TOC -->
      <div class="rounded-xl bg-sand/70 border border-border-warm p-4">
        <button
          type="button"
          class="w-full flex items-center justify-between text-xs font-semibold uppercase tracking-wider cursor-pointer"
          @click="tocOpen = !tocOpen"
        >
          <span>{{ t('journalPage.jumpSection') }}</span>
          <span>{{ tocOpen ? '−' : '+' }}</span>
        </button>
        <ul v-show="tocOpen" class="mt-3 space-y-1.5 text-sm">
          <li v-for="(sec, idx) in article.sections" :key="sec.heading">
            <a :href="`#sec-${idx}`" class="underline text-forest/80 hover:text-terracotta-dark">{{ sec.heading }}</a>
          </li>
        </ul>
      </div>

      <!-- Body Sections -->
      <div class="space-y-7">
        <p class="text-base font-light text-forest/85 leading-relaxed">{{ article.excerpt }}</p>
        <section v-for="(sec, idx) in article.sections" :id="`sec-${idx}`" :key="sec.heading" class="space-y-2">
          <h2 class="font-display text-2xl sm:text-3xl">{{ sec.heading }}</h2>
          <p class="text-base font-light text-forest/85 leading-relaxed">{{ sec.body }}</p>
        </section>
      </div>

      <!-- Shoppable Plant Recommendation -->
      <div class="rounded-2xl bg-sand/60 border border-border-warm p-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
        <div class="sm:col-span-7 space-y-2">
          <span class="text-[12px] font-semibold uppercase tracking-wider text-terracotta-dark">
            {{ t('journalPage.featuredInGuide') }}
          </span>
          <h3 class="font-display text-2xl">{{ recommendedPlant.name }}</h3>
          <p class="text-sm font-light text-forest/75">{{ recommendedPlant.botanicalName }}</p>
        </div>
        <div class="sm:col-span-5">
          <ProductCard :product="recommendedPlant" />
        </div>
      </div>

      <!-- Mid-Article 15% Off Signup -->
      <div id="article-signup" class="rounded-2xl bg-forest text-cream p-5 sm:p-7 text-center space-y-4">
        <h3 class="font-display text-2xl sm:text-3xl">{{ t('journalPage.signupTitle') }}</h3>
        <form
          class="max-w-md mx-auto flex"
          @submit.prevent="handleClaimDiscount"
        >
          <input
            v-model="promoEmail"
            type="email"
            required
            :disabled="newsletterSubscribed"
            :placeholder="newsletterSubscribed ? t('journalPage.signupSubscribed') : t('journalPage.signupPlaceholder')"
            class="flex-1 min-w-0 h-10 rounded-l-full bg-white disabled:bg-sand/85 text-forest px-4 text-xs focus:outline-none"
          />
          <button
            type="submit"
            :disabled="newsletterSubscribed"
            class="h-10 rounded-r-full bg-terracotta hover:bg-terracotta-dark disabled:bg-olive px-4 sm:px-5 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-colors"
          >
            {{ newsletterSubscribed ? t('journalPage.signupBtnDone') : t('journalPage.signupBtn') }}
          </button>
        </form>
      </div>

      <!-- Keep Reading (3 Cards) -->
      <section class="pt-6 border-t border-border-warm">
        <h2 class="font-display text-3xl mb-6">{{ t('journalPage.keepReading') }}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <RouterLink v-for="rel in relatedArticles" :key="rel.slug" :to="`/journal/${rel.slug}`" class="group block">
            <div class="aspect-[16/10] rounded-xl overflow-hidden bg-sand mb-2.5">
              <PlantArt :art="rel.art" :alt="rel.title" />
            </div>
            <p class="text-[12px] text-forest/60">{{ rel.date }}</p>
            <h3 class="font-display text-xl leading-snug group-hover:text-terracotta-dark">{{ rel.title }}</h3>
          </RouterLink>
        </div>
      </section>
    </article>
  </main>
</template>
