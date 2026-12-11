<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useShopStore } from '@/stores/shop'
import { useI18n } from '@/composables/useI18n'
import { quizSteps } from '@/data/pagesData'
import { catalogProducts } from '@/data/catalogData'
import PlantArt from '@/components/PlantArt.vue'
import ProductCard from '@/components/ProductCard.vue'

const shopStore = useShopStore()
const { t } = useI18n()

const phase = ref('intro') // 'intro' | 'questions' | 'results'
const stepIdx = ref(0)
const validationError = ref('')
const emailError = ref('')

const answers = ref({
  pets: '',
  experience: '',
  travel: '',
  light: [],
  sizes: [],
  name: '',
  email: '',
  optIn: true,
})

const totalSteps = quizSteps.length + 1
const currentQuestion = computed(() => quizSteps[stepIdx.value] || null)
const localizedQuestion = computed(() => t('quizPage.steps')[stepIdx.value] || null)
const progressPct = computed(() => Math.round(((stepIdx.value + 1) / totalSteps) * 100))

const resultsHeading = computed(() => {
  const cleanName = answers.value.name.trim()
  if (cleanName) {
    return t('quizPage.resultsTitleNamed').replace('{name}', cleanName)
  }
  return t('quizPage.resultsTitle')
})

const localizedLightSummary = computed(() => {
  if (!answers.value.light.length) return t('quizPage.balancedLight')
  return answers.value.light
    .map((val) => {
      const translated = t(`catalog.options.${val}`)
      return translated === `catalog.options.${val}` ? val : translated
    })
    .join(', ')
})

const matchedPlants = computed(() => {
  const list = catalogProducts.filter((p) => {
    if (answers.value.pets === 'yes' && !p.petFriendly) return false
    if (answers.value.experience === 'beginner' && p.careLevel === 'Advanced') return false
    if (answers.value.light.length && !answers.value.light.includes(p.lightLevel)) return false
    if (answers.value.sizes.length && !answers.value.sizes.some((s) => p.plantSizes.includes(s))) {
      return false
    }
    return true
  })
  const pool = list.length ? [...list] : [...catalogProducts]
  if (answers.value.travel === 'high') {
    pool.sort((a, b) => {
      const score = (p) => (p.waterNeeds === 'Low' ? 2 : 0) + (p.smartWatering ? 1 : 0)
      return score(b) - score(a)
    })
  }
  return pool.slice(0, 4)
})

function selectSingle(key, val) {
  answers.value[key] = val
  validationError.value = ''
  stepIdx.value += 1
}

function toggleMulti(key, val) {
  const arr = answers.value[key]
  const idx = arr.indexOf(val)
  if (idx === -1) arr.push(val)
  else arr.splice(idx, 1)
  validationError.value = ''
}

function nextMulti() {
  const q = currentQuestion.value
  if (q && !answers.value[q.id].length) {
    validationError.value = t('quizPage.minSelectErr')
    return
  }
  validationError.value = ''
  stepIdx.value += 1
}

function finishQuiz() {
  const cleanEmail = answers.value.email.trim()
  if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    emailError.value = t('quizPage.emailErr')
    return
  }
  emailError.value = ''
  if (cleanEmail && answers.value.optIn) {
    shopStore.subscribeNewsletter(cleanEmail, 10)
  }
  phase.value = 'results'
}

function goBack() {
  validationError.value = ''
  emailError.value = ''
  if (stepIdx.value === 0) phase.value = 'intro'
  else stepIdx.value -= 1
}

function restartQuiz() {
  answers.value = { pets: '', experience: '', travel: '', light: [], sizes: [], name: '', email: '', optIn: true }
  stepIdx.value = 0
  emailError.value = ''
  phase.value = 'intro'
}
</script>

<template>
  <main class="bg-cream text-forest min-h-screen py-10 lg:py-14">
    <div class="mx-auto max-w-[1120px] px-4 sm:px-8">
      <!-- Intro Screen -->
      <section v-if="phase === 'intro'" class="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        <div class="md:col-span-6 aspect-square rounded-2xl overflow-hidden bg-sand">
          <PlantArt art="living-room" alt="Plant Finder Quiz room" />
        </div>
        <div class="md:col-span-6 space-y-5">
          <span class="text-[12px] font-semibold tracking-[0.18em] uppercase text-forest/65 block">
            {{ t('pages.quizEyebrow') }}
          </span>
          <h1 class="font-display font-normal text-4xl sm:text-5xl leading-[1.1]">
            {{ t('pages.quizTitle') }}
          </h1>
          <p class="text-base font-light text-forest/80 leading-relaxed">
            {{ t('quizPage.introBody') }}
          </p>
          <button
            type="button"
            class="rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-9 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
            @click="phase = 'questions'"
          >
            {{ t('pages.quizStart') }} &rsaquo;
          </button>
        </div>
      </section>

      <!-- Step-by-Step Questions -->
      <section v-else-if="phase === 'questions'" class="space-y-8">
        <!-- Top Bar + Progress -->
        <div class="space-y-3">
          <div class="flex items-center justify-between text-xs font-medium">
            <button type="button" class="hover:text-terracotta-dark cursor-pointer" @click="goBack">
              &larr; {{ t('quizPage.back') }}
            </button>
            <span class="text-forest/70">{{ stepIdx + 1 }} {{ t('quizPage.of') }} {{ totalSteps }}</span>
          </div>
          <div class="h-2 w-full rounded-full bg-sand overflow-hidden">
            <div class="h-full bg-sage-text transition-all duration-300 rounded-full" :style="{ width: `${progressPct}%` }" />
          </div>
        </div>

        <!-- Question Card (Steps 1–5) -->
        <div v-if="currentQuestion && localizedQuestion" class="grid grid-cols-1 md:grid-cols-12 gap-8 items-center rounded-2xl bg-sand/55 border border-border-warm p-6 sm:p-10">
          <div class="md:col-span-5 aspect-square rounded-xl overflow-hidden bg-cream">
            <PlantArt :art="currentQuestion.art" :alt="localizedQuestion.question" />
          </div>

          <div class="md:col-span-7 space-y-5">
            <div>
              <h2 class="font-display font-normal text-3xl sm:text-[36px] leading-tight mb-2">
                {{ localizedQuestion.question }}
              </h2>
              <p class="text-xs font-medium uppercase tracking-wider text-forest/60">
                {{ localizedQuestion.hint }}
              </p>
            </div>

            <!-- Single-select options -->
            <div v-if="currentQuestion.type === 'single'" class="space-y-2.5">
              <button
                v-for="(opt, oIdx) in currentQuestion.options"
                :key="opt.value"
                type="button"
                class="w-full text-left rounded-full px-5 py-3 text-sm font-medium border transition-colors cursor-pointer"
                :class="
                  answers[currentQuestion.id] === opt.value
                    ? 'bg-forest text-cream border-forest'
                    : 'bg-cream text-forest border-border-warm hover:border-forest'
                "
                @click="selectSingle(currentQuestion.id, opt.value)"
              >
                {{ localizedQuestion.options[oIdx] || opt.label }}
              </button>
            </div>

            <!-- Multi-select options -->
            <div v-else class="space-y-3">
              <div class="flex flex-wrap gap-2.5">
                <button
                  v-for="(opt, oIdx) in currentQuestion.options"
                  :key="opt.value"
                  type="button"
                  class="rounded-full px-5 py-2.5 text-sm font-medium border transition-colors cursor-pointer"
                  :class="
                    answers[currentQuestion.id].includes(opt.value)
                      ? 'bg-forest text-cream border-forest'
                      : 'bg-cream text-forest border-border-warm hover:border-forest'
                  "
                  @click="toggleMulti(currentQuestion.id, opt.value)"
                >
                  {{ localizedQuestion.options[oIdx] || opt.label }}
                </button>
              </div>
              <p v-if="validationError" class="text-xs font-medium text-berry">{{ validationError }}</p>
              <button
                type="button"
                class="rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-8 py-2.5 text-xs font-semibold cursor-pointer"
                @click="nextMulti"
              >
                {{ t('quizPage.next') }} &rsaquo;
              </button>
            </div>

            <p class="rounded-xl bg-sage/50 px-4 py-2.5 text-xs text-sage-text">
              {{ localizedQuestion.tip }}
            </p>
          </div>
        </div>

        <!-- Step 6: Lead Gate / Finish -->
        <form
          v-else
          novalidate
          class="max-w-xl mx-auto rounded-2xl bg-sand/65 border border-border-warm p-5 sm:p-8 space-y-5"
          @submit.prevent="finishQuiz"
        >
          <h2 class="font-display text-3xl text-center">{{ t('quizPage.gateTitle') }}</h2>
          <p class="text-sm font-light text-forest/75 text-center">
            {{ t('quizPage.gateSub') }}
          </p>
          <div class="space-y-3">
            <input
              v-model="answers.name"
              type="text"
              :placeholder="t('quizPage.namePlaceholder')"
              class="w-full h-11 rounded-full bg-white border border-border-warm px-5 text-sm focus:outline-none focus:border-forest"
            />
            <div>
              <input
                v-model="answers.email"
                type="email"
                :placeholder="t('quizPage.emailPlaceholder')"
                class="w-full h-11 rounded-full bg-white border px-5 text-sm focus:outline-none transition-colors"
                :class="emailError ? 'border-berry' : 'border-border-warm focus:border-forest'"
                @input="emailError = ''"
              />
              <p v-if="emailError" class="text-xs font-medium text-berry mt-1 pl-3">{{ emailError }}</p>
            </div>
            <label class="flex items-center gap-2 text-xs text-forest/75 cursor-pointer">
              <input v-model="answers.optIn" type="checkbox" class="accent-forest" />
              <span>{{ t('quizPage.optInLabel') }}</span>
            </label>
          </div>
          <button
            type="submit"
            class="w-full rounded-full bg-terracotta hover:bg-terracotta-dark text-cream py-3 text-sm font-semibold cursor-pointer transition-colors"
          >
            {{ t('quizPage.seeResults') }} &rsaquo;
          </button>
        </form>
      </section>

      <!-- Matched Plants Results -->
      <section v-else class="space-y-8">
        <div class="text-center space-y-3">
          <span class="text-[12px] font-semibold tracking-[0.18em] uppercase text-terracotta-dark">
            {{ t('quizPage.resultsEyebrow') }}
          </span>
          <h1 class="font-display text-4xl sm:text-5xl">{{ resultsHeading }}</h1>
          <p class="text-sm font-light text-forest/75 max-w-xl mx-auto">
            {{ answers.pets === 'yes' ? t('quizPage.matchedForPets') : t('quizPage.matchedForIndoor') }}
            {{ t('quizPage.withLight') }} {{ localizedLightSummary }}<span v-if="answers.travel === 'high'"> &middot; {{ t('quizPage.travelNote') }}</span>.
          </p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          <ProductCard v-for="plant in matchedPlants" :key="plant.id" :product="plant" />
        </div>

        <div class="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            type="button"
            class="rounded-full border border-forest/35 px-7 py-2.5 text-xs font-semibold hover:bg-forest hover:text-cream transition-colors cursor-pointer"
            @click="restartQuiz"
          >
            {{ t('quizPage.retake') }}
          </button>
          <RouterLink
            to="/collections/all-plants"
            class="rounded-full bg-terracotta hover:bg-terracotta-dark text-cream px-8 py-2.5 text-xs font-semibold transition-colors"
          >
            {{ t('quizPage.browseAll') }}
          </RouterLink>
        </div>
      </section>
    </div>
  </main>
</template>
