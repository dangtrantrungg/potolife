<script setup>
import { ref, computed, nextTick, onUnmounted } from 'vue'
import { useShopStore } from '@/stores/shop'
import { useI18n } from '@/composables/useI18n'

const shopStore = useShopStore()
const { t } = useI18n()

const step = ref(1) // 1: account details | 2: 6-digit OTP verification
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const showTermsModal = ref(false)
const submittedStep1 = ref(false)

const form = ref({
  name: '',
  phone: '',
  email: '',
  password: '',
  confirmPassword: '',
  referralCode: '',
  agreeTerms: false,
  marketingOptIn: true,
})

const otpDigits = ref(['', '', '', '', '', ''])
const otpInputs = ref([])
const demoOtpCode = ref('482916')
const otpError = ref('')
const resendCountdown = ref(0)
let countdownTimer = null

const normalizedPhoneDigits = computed(() => form.value.phone.replace(/\D/g, ''))
const formattedPhoneDisplay = computed(() => {
  const raw = form.value.phone.trim()
  if (!raw) return ''
  return `+84 ${raw.replace(/^\+?84/, '').replace(/^0+/, '').trim()}`
})

const pwRules = computed(() => {
  const pw = form.value.password
  return {
    minLen: pw.length >= 8,
    mixedCase: /[a-z]/.test(pw) && /[A-Z]/.test(pw),
    hasNumberOrSymbol: /[\d\W_]/.test(pw),
  }
})

const passwordStrength = computed(() => {
  const pw = form.value.password
  if (!pw) return { score: 0, label: '', color: 'bg-border-warm' }
  let score = 0
  if (pwRules.value.minLen) score += 1
  if (pwRules.value.mixedCase) score += 1
  if (pwRules.value.hasNumberOrSymbol) score += 1
  if (pw.length >= 12) score += 1

  if (score <= 1) return { score: 1, label: t('auth.pwWeak'), color: 'bg-berry' }
  if (score === 2) return { score: 2, label: t('auth.pwFair'), color: 'bg-terracotta' }
  if (score === 3) return { score: 3, label: t('auth.pwGood'), color: 'bg-olive' }
  return { score: 4, label: t('auth.pwStrong'), color: 'bg-forest' }
})

const passwordsMatch = computed(
  () => Boolean(form.value.confirmPassword) && form.value.password === form.value.confirmPassword,
)

const fieldErrors = computed(() => {
  const errs = {}
  if (form.value.name.trim().length < 2) errs.name = t('auth.errName')
  if (normalizedPhoneDigits.value.length < 9 || normalizedPhoneDigits.value.length > 11) {
    errs.phone = t('auth.errPhone')
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email.trim())) {
    errs.email = t('auth.errEmail')
  }
  if (!pwRules.value.minLen || !pwRules.value.hasNumberOrSymbol || !/[a-zA-Z]/.test(form.value.password)) {
    errs.password = t('auth.errPasswordWeak')
  }
  if (!form.value.confirmPassword || form.value.password !== form.value.confirmPassword) {
    errs.confirmPassword = t('auth.errPasswordMismatch')
  }
  if (!form.value.agreeTerms) {
    errs.agreeTerms = t('auth.errTerms')
  }
  return errs
})

function generateDemoOtp() {
  return String(Math.floor(100000 + Math.random() * 900000))
}

function startCountdown() {
  if (countdownTimer) clearInterval(countdownTimer)
  resendCountdown.value = 60
  countdownTimer = setInterval(() => {
    if (resendCountdown.value <= 1) {
      clearInterval(countdownTimer)
      countdownTimer = null
      resendCountdown.value = 0
    } else {
      resendCountdown.value -= 1
    }
  }, 1000)
}

async function proceedToOtp() {
  submittedStep1.value = true
  if (Object.keys(fieldErrors.value).length > 0) return

  demoOtpCode.value = generateDemoOtp()
  otpDigits.value = ['', '', '', '', '', '']
  otpError.value = ''
  step.value = 2
  startCountdown()
  await nextTick()
  otpInputs.value[0]?.focus()
}

function backToStep1() {
  step.value = 1
  otpError.value = ''
}

function resendOtp() {
  if (resendCountdown.value > 0) return
  demoOtpCode.value = generateDemoOtp()
  otpDigits.value = ['', '', '', '', '', '']
  otpError.value = ''
  startCountdown()
  shopStore.showToast(`OTP code resent (${demoOtpCode.value})`)
  otpInputs.value[0]?.focus()
}

function fillDemoOtp() {
  otpDigits.value = demoOtpCode.value.split('')
  otpError.value = ''
}

function handleOtpInput(idx, e) {
  const digit = (e.target.value || '').replace(/\D/g, '').slice(-1)
  otpDigits.value[idx] = digit
  otpError.value = ''
  if (digit && idx < 5) {
    otpInputs.value[idx + 1]?.focus()
  }
}

function handleOtpKeydown(idx, e) {
  if (e.key === 'Backspace' && !otpDigits.value[idx] && idx > 0) {
    otpInputs.value[idx - 1]?.focus()
  }
}

function handleOtpPaste(e) {
  const pasted = (e.clipboardData?.getData('text') || '').replace(/\D/g, '').slice(0, 6)
  if (!pasted) return
  e.preventDefault()
  for (let i = 0; i < 6; i += 1) {
    otpDigits.value[i] = pasted[i] || ''
  }
  const focusIdx = Math.min(5, pasted.length)
  otpInputs.value[focusIdx]?.focus()
  otpError.value = ''
}

function verifyAndCreate() {
  const code = otpDigits.value.join('')
  if (code.length < 6) {
    otpError.value = t('auth.otpInvalid')
    return
  }
  if (code !== demoOtpCode.value) {
    otpError.value = t('auth.otpMismatch')
    return
  }

  shopStore.register({
    name: form.value.name,
    phone: formattedPhoneDisplay.value,
    email: form.value.email,
    password: form.value.password,
    referralCode: form.value.referralCode,
    marketingOptIn: form.value.marketingOptIn,
  })
}

onUnmounted(() => {
  if (countdownTimer) clearInterval(countdownTimer)
})
</script>

<template>
  <div class="space-y-3">
    <!-- Compact 2-Step Progress Strip -->
    <div class="flex items-center gap-2 text-xs">
      <div class="flex items-center gap-1.5">
        <span
          class="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-semibold transition-colors"
          :class="step >= 1 ? 'bg-forest text-cream' : 'bg-sand text-forest/60'"
        >
          <span v-if="step > 1">&check;</span>
          <span v-else>1</span>
        </span>
        <span class="font-medium" :class="step === 1 ? 'text-forest' : 'text-forest/65'">
          {{ t('auth.stepInfo') }}
        </span>
      </div>
      <div class="flex-1 h-px bg-border-warm" />
      <div class="flex items-center gap-1.5">
        <span
          class="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-semibold transition-colors"
          :class="step === 2 ? 'bg-forest text-cream' : 'bg-sand text-forest/55'"
        >
          2
        </span>
        <span class="font-medium" :class="step === 2 ? 'text-forest' : 'text-forest/55'">
          {{ t('auth.stepVerify') }}
        </span>
      </div>
    </div>

    <!-- STEP 1: Symmetrical 3x2 Single-Screen E-Commerce Registration -->
    <form v-if="step === 1" class="space-y-2.5" novalidate @submit.prevent="proceedToOtp">
      <!-- Social Sign-Up -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
        <button
          type="button"
          class="h-9 rounded-full bg-white border border-border-warm hover:border-forest flex items-center justify-center gap-2 text-xs font-semibold text-forest transition-colors cursor-pointer"
          @click="shopStore.socialLogin('google')"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.2.8 3.9 1.5l2.7-2.6C16.9 3.3 14.7 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12S6.7 21.6 12 21.6c6.9 0 9.2-4.8 9.2-7.3 0-.5-.1-.9-.1-1.3H12Z" />
          </svg>
          <span>{{ t('auth.continueGoogle') }}</span>
        </button>

        <button
          type="button"
          class="h-9 rounded-full bg-white border border-border-warm hover:border-forest flex items-center justify-center gap-2 text-xs font-semibold text-forest transition-colors cursor-pointer"
          @click="shopStore.socialLogin('facebook')"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#1877F2" d="M22 12a10 10 0 1 0-11.6 9.9v-7h-2.3V12h2.3V9.8c0-2.3 1.4-3.6 3.5-3.6 1 0 2 .2 2 .2v2.2h-1.1c-1.1 0-1.5.7-1.5 1.4V12h2.6l-.4 2.9h-2.2v7A10 10 0 0 0 22 12Z" />
          </svg>
          <span>{{ t('auth.continueFacebook') }}</span>
        </button>
      </div>

      <div class="relative flex items-center">
        <div class="flex-1 border-t border-border-warm" />
        <span class="px-2.5 text-[11px] text-forest/55">{{ t('auth.orSocial') }}</span>
        <div class="flex-1 border-t border-border-warm" />
      </div>

      <!-- Row 1: Full Name & Phone (+84) -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <label class="block">
          <span class="text-xs font-medium text-forest/85 block mb-1">
            {{ t('auth.fullName') }} <span class="text-berry">*</span>
          </span>
          <input
            v-model="form.name"
            type="text"
            autocomplete="name"
            placeholder="Nguyen Minh Anh"
            class="w-full h-9.5 rounded-full bg-white border px-3.5 text-sm focus:outline-none transition-colors"
            :class="submittedStep1 && fieldErrors.name ? 'border-berry' : 'border-border-warm focus:border-forest'"
          />
          <span v-if="submittedStep1 && fieldErrors.name" class="text-[11px] text-berry mt-0.5 block">
            {{ fieldErrors.name }}
          </span>
        </label>

        <label class="block">
          <span class="text-xs font-medium text-forest/85 block mb-1">
            {{ t('auth.phone') }} <span class="text-berry">*</span>
          </span>
          <div
            class="flex items-center h-9.5 rounded-full bg-white border overflow-hidden transition-colors"
            :class="submittedStep1 && fieldErrors.phone ? 'border-berry' : 'border-border-warm focus-within:border-forest'"
          >
            <span class="pl-3 pr-2 text-xs font-semibold text-forest/65 border-r border-border-warm select-none">
              +84
            </span>
            <input
              v-model="form.phone"
              type="tel"
              inputmode="tel"
              autocomplete="tel"
              :placeholder="t('auth.phonePlaceholder')"
              class="w-full h-full px-2.5 text-sm bg-transparent focus:outline-none"
            />
          </div>
          <span v-if="submittedStep1 && fieldErrors.phone" class="text-[11px] text-berry mt-0.5 block">
            {{ fieldErrors.phone }}
          </span>
        </label>
      </div>

      <!-- Row 2: Email & Referral Code -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <label class="block">
          <span class="text-xs font-medium text-forest/85 block mb-1">
            {{ t('auth.email') }} <span class="text-berry">*</span>
          </span>
          <input
            v-model="form.email"
            type="email"
            autocomplete="email"
            placeholder="you@example.com"
            class="w-full h-9.5 rounded-full bg-white border px-3.5 text-sm focus:outline-none transition-colors"
            :class="submittedStep1 && fieldErrors.email ? 'border-berry' : 'border-border-warm focus:border-forest'"
          />
          <span v-if="submittedStep1 && fieldErrors.email" class="text-[11px] text-berry mt-0.5 block">
            {{ fieldErrors.email }}
          </span>
        </label>

        <label class="block">
          <span class="text-xs font-medium text-forest/75 block mb-1">{{ t('auth.referralOptional') }}</span>
          <input
            v-model="form.referralCode"
            type="text"
            :placeholder="t('auth.referralPlaceholder')"
            class="w-full h-9.5 rounded-full bg-white border border-border-warm px-3.5 text-xs uppercase placeholder:normal-case text-forest focus:outline-none focus:border-forest"
          />
        </label>
      </div>

      <!-- Row 3: Password & Confirm Password -->
      <div class="space-y-1.5">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <label class="block">
            <span class="text-xs font-medium text-forest/85 block mb-1">
              {{ t('auth.password') }} <span class="text-berry">*</span>
            </span>
            <div class="relative">
              <input
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="new-password"
                placeholder="••••••••"
                class="w-full h-9.5 rounded-full bg-white border pl-3.5 pr-12 text-sm focus:outline-none transition-colors"
                :class="submittedStep1 && fieldErrors.password ? 'border-berry' : 'border-border-warm focus:border-forest'"
              />
              <button
                type="button"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-forest/65 hover:text-forest cursor-pointer"
                @click="showPassword = !showPassword"
              >
                {{ showPassword ? t('auth.hide') : t('auth.show') }}
              </button>
            </div>
            <span v-if="submittedStep1 && fieldErrors.password" class="text-[11px] text-berry mt-0.5 block">
              {{ fieldErrors.password }}
            </span>
          </label>

          <label class="block">
            <span class="text-xs font-medium text-forest/85 block mb-1">
              {{ t('auth.confirmPassword') }} <span class="text-berry">*</span>
            </span>
            <div class="relative">
              <input
                v-model="form.confirmPassword"
                :type="showConfirmPassword ? 'text' : 'password'"
                autocomplete="new-password"
                :placeholder="t('auth.confirmPlaceholder')"
                class="w-full h-9.5 rounded-full bg-white border pl-3.5 pr-12 text-sm focus:outline-none transition-colors"
                :class="
                  submittedStep1 && fieldErrors.confirmPassword
                    ? 'border-berry'
                    : passwordsMatch
                      ? 'border-olive focus:border-forest'
                      : 'border-border-warm focus:border-forest'
                "
              />
              <button
                type="button"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-forest/65 hover:text-forest cursor-pointer"
                @click="showConfirmPassword = !showConfirmPassword"
              >
                {{ showConfirmPassword ? t('auth.hide') : t('auth.show') }}
              </button>
            </div>
            <span v-if="passwordsMatch" class="text-[11px] text-sage-text font-medium mt-0.5 block">
              &check; {{ t('auth.pwMatchOk') }}
            </span>
            <span v-else-if="submittedStep1 && fieldErrors.confirmPassword" class="text-[11px] text-berry mt-0.5 block">
              {{ fieldErrors.confirmPassword }}
            </span>
          </label>
        </div>

        <!-- Compact Password Strength Meter (shown only while typing) -->
        <div v-if="form.password" class="space-y-1 px-0.5">
          <div class="grid grid-cols-4 gap-1.5">
            <span
              v-for="seg in 4"
              :key="seg"
              class="h-1 rounded-full transition-colors duration-200"
              :class="seg <= passwordStrength.score ? passwordStrength.color : 'bg-border-warm'"
            />
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div class="flex flex-wrap gap-x-2.5">
              <span :class="pwRules.minLen ? 'text-sage-text font-medium' : 'text-forest/55'">
                {{ pwRules.minLen ? '✓' : '○' }} {{ t('auth.pwRuleLen') }}
              </span>
              <span :class="pwRules.mixedCase ? 'text-sage-text font-medium' : 'text-forest/55'">
                {{ pwRules.mixedCase ? '✓' : '○' }} {{ t('auth.pwRuleCase') }}
              </span>
              <span :class="pwRules.hasNumberOrSymbol ? 'text-sage-text font-medium' : 'text-forest/55'">
                {{ pwRules.hasNumberOrSymbol ? '✓' : '○' }} {{ t('auth.pwRuleNum') }}
              </span>
            </div>
            <span class="font-semibold text-forest">{{ passwordStrength.label }}</span>
          </div>
        </div>
      </div>

      <!-- Legal & Marketing Checkboxes -->
      <div class="space-y-1.5 pt-0.5 text-xs text-forest/80">
        <label class="flex items-start gap-2 cursor-pointer">
          <input v-model="form.agreeTerms" type="checkbox" class="accent-forest h-3.5 w-3.5 mt-0.5 shrink-0" />
          <span class="leading-snug">
            {{ t('auth.agreeTermsPrefix') }}
            <button
              type="button"
              class="underline underline-offset-2 font-medium text-forest hover:text-terracotta-dark cursor-pointer"
              @click.prevent="showTermsModal = !showTermsModal"
            >
              {{ t('auth.termsLink') }}
            </button>
            {{ t('auth.andWord') }}
            <button
              type="button"
              class="underline underline-offset-2 font-medium text-forest hover:text-terracotta-dark cursor-pointer"
              @click.prevent="showTermsModal = !showTermsModal"
            >
              {{ t('auth.privacyLink') }}
            </button>
            <span class="text-berry"> *</span>
          </span>
        </label>
        <span v-if="submittedStep1 && fieldErrors.agreeTerms" class="text-[11px] text-berry block pl-5">
          {{ fieldErrors.agreeTerms }}
        </span>

        <div
          v-if="showTermsModal"
          class="rounded-xl bg-sand/80 border border-border-warm p-2.5 text-[11px] text-forest/80 space-y-1"
        >
          <div class="flex items-center justify-between">
            <p class="font-semibold text-forest">{{ t('auth.termsModalTitle') }}</p>
            <button
              type="button"
              class="text-forest/65 hover:text-forest font-medium cursor-pointer"
              @click="showTermsModal = false"
            >
              {{ t('auth.closeBtn') }}
            </button>
          </div>
          <p class="leading-relaxed">{{ t('auth.termsModalBody') }}</p>
        </div>

        <label class="flex items-start gap-2 cursor-pointer">
          <input v-model="form.marketingOptIn" type="checkbox" class="accent-forest h-3.5 w-3.5 mt-0.5 shrink-0" />
          <span class="leading-snug text-forest/70">{{ t('auth.marketingOptIn') }}</span>
        </label>
      </div>

      <button
        type="submit"
        class="w-full rounded-full bg-terracotta hover:bg-terracotta-dark text-cream py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5 cursor-pointer"
      >
        {{ t('auth.continueOtp') }}
      </button>
    </form>

    <!-- STEP 2: Shopee-Style 6-Digit OTP Verification -->
    <form v-else class="space-y-4" @submit.prevent="verifyAndCreate">
      <div class="space-y-1">
        <button
          type="button"
          class="inline-flex items-center gap-1.5 text-xs font-medium text-forest/70 hover:text-forest cursor-pointer"
          @click="backToStep1"
        >
          &larr; {{ t('auth.otpEditInfo') }}
        </button>
        <h1 class="font-display font-normal text-2xl sm:text-3xl">{{ t('auth.otpTitle') }}</h1>
        <p class="text-xs sm:text-sm font-light text-forest/75 leading-relaxed">
          {{ t('auth.otpSub') }}
          <strong class="font-medium text-forest">{{ formattedPhoneDisplay }}</strong>
          ({{ form.email }}).
        </p>
      </div>

      <!-- Demo Code Helper Pill -->
      <div class="rounded-xl bg-sage/45 border border-sage px-3.5 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-sage-text">
        <span>
          {{ t('auth.otpDemoLabel') }}
          <strong class="font-mono tracking-widest text-sm ml-1">{{ demoOtpCode }}</strong>
        </span>
        <button
          type="button"
          class="rounded-full bg-forest text-cream px-3 py-1 text-[11px] font-semibold hover:bg-terracotta-dark transition-colors cursor-pointer shrink-0"
          @click="fillDemoOtp"
        >
          {{ t('auth.otpAutoFill') }}
        </button>
      </div>

      <!-- 6 Individual OTP Inputs -->
      <div class="grid grid-cols-6 gap-1.5 sm:gap-2.5" @paste="handleOtpPaste">
        <input
          v-for="(digit, idx) in otpDigits"
          :key="idx"
          :ref="(el) => (otpInputs[idx] = el)"
          :value="digit"
          type="text"
          inputmode="numeric"
          maxlength="1"
          :aria-label="`OTP digit ${idx + 1}`"
          class="min-w-0 w-full h-11 sm:h-12 text-center rounded-xl bg-white border text-base sm:text-lg font-semibold text-forest focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/15 transition-all"
          :class="otpError ? 'border-berry' : 'border-border-warm'"
          @input="handleOtpInput(idx, $event)"
          @keydown="handleOtpKeydown(idx, $event)"
        />
      </div>

      <p v-if="otpError" class="text-xs font-medium text-berry">{{ otpError }}</p>

      <button
        type="submit"
        class="w-full rounded-full bg-terracotta hover:bg-terracotta-dark text-cream py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5 cursor-pointer"
      >
        {{ t('auth.otpVerifyBtn') }}
      </button>

      <div class="text-center text-xs text-forest/70">
        <span v-if="resendCountdown > 0">
          {{ t('auth.otpResendIn') }} <strong class="tabular-nums text-forest">{{ resendCountdown }}s</strong>
        </span>
        <button
          v-else
          type="button"
          class="underline underline-offset-4 font-medium text-forest hover:text-terracotta-dark cursor-pointer"
          @click="resendOtp"
        >
          {{ t('auth.otpResendNow') }}
        </button>
      </div>
    </form>
  </div>
</template>
