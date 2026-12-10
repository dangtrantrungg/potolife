<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from '@/composables/useI18n'
import { journalArticles } from '@/data/pagesData'
import PlantArt from '@/components/PlantArt.vue'

const { t } = useI18n()

const activeTag = ref('ALL')
const tags = ['ALL', 'CARE GUIDE', 'PET SAFE', 'STYLING', 'BEGINNER', 'GIFTING', 'LOW LIGHT']

const filteredArticles = computed(() =>
  activeTag.value === 'ALL'
    ? journalArticles
    : journalArticles.filter((a) => a.tag === activeTag.value),
)
</script>

<template>
  <main class="bg-cream text-forest min-h-screen py-12">
    <div class="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 space-y-10">
      <!-- Header -->
      <div class="border-b border-border-warm pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span class="text-[12px] font-semibold tracking-[0.18em] uppercase text-forest/60 block mb-2">
            FROM THE JOURNAL
          </span>
          <h1 class="font-display font-normal text-4xl sm:text-5xl">{{ t('pages.journalTitle') }}</h1>
        </div>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="tag in tags"
            :key="tag"
            type="button"
            class="rounded-full px-3.5 py-1 text-[12px] font-semibold tracking-wider border transition-colors cursor-pointer"
            :class="activeTag === tag ? 'bg-forest text-cream border-forest' : 'bg-white border-border-warm hover:border-forest'"
            @click="activeTag = tag"
          >
            {{ tag }}
          </button>
        </div>
      </div>

      <!-- Lead Featured Article -->
      <article
        v-if="activeTag === 'ALL'"
        class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-sand/70 p-6 sm:p-8"
      >
        <RouterLink
          :to="`/journal/${journalArticles[0].slug}`"
          class="lg:col-span-7 aspect-[16/10] rounded-xl overflow-hidden bg-cream block group"
        >
          <div class="h-full w-full transition-transform duration-500 group-hover:scale-105">
            <PlantArt :art="journalArticles[0].art" :alt="journalArticles[0].title" />
          </div>
        </RouterLink>
        <div class="lg:col-span-5 space-y-3">
          <span class="text-[12px] font-semibold tracking-[0.16em] uppercase text-terracotta-dark">
            {{ journalArticles[0].tag }} &middot; {{ journalArticles[0].date }}
          </span>
          <h2 class="font-display text-3xl leading-snug">
            <RouterLink :to="`/journal/${journalArticles[0].slug}`" class="hover:text-terracotta-dark transition-colors">
              {{ journalArticles[0].title }}
            </RouterLink>
          </h2>
          <p class="text-sm font-light text-forest/80 leading-relaxed">{{ journalArticles[0].excerpt }}</p>
          <RouterLink
            :to="`/journal/${journalArticles[0].slug}`"
            class="inline-block rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-7 py-2.5 text-xs font-semibold transition-colors"
          >
            Read Guide
          </RouterLink>
        </div>
      </article>

      <!-- Article Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        <article v-for="post in filteredArticles" :key="post.slug" class="group flex flex-col">
          <RouterLink :to="`/journal/${post.slug}`" class="aspect-[16/10] rounded-2xl overflow-hidden bg-sand mb-4 block">
            <div class="h-full w-full transition-transform duration-500 group-hover:scale-105">
              <PlantArt :art="post.art" :alt="post.title" />
            </div>
          </RouterLink>
          <p class="text-[12px] text-forest/60 mb-1">{{ post.date }} &middot; {{ post.readTime }}</p>
          <h3 class="font-display text-2xl leading-snug mb-2">
            <RouterLink :to="`/journal/${post.slug}`" class="group-hover:text-terracotta-dark transition-colors">
              {{ post.title }}
            </RouterLink>
          </h3>
          <p class="text-sm font-light text-forest/75 line-clamp-2">{{ post.excerpt }}</p>
        </article>
      </div>
    </div>
  </main>
</template>
