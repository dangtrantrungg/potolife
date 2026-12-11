import { ref, computed, watch } from 'vue'
import { defineStore, acceptHMRUpdate } from 'pinia'
import { freeGiftRule, cartPolicy } from '@/data/cartData'
import { useLocaleStore } from '@/stores/locale'

const SHOP_STORAGE_KEY = 'potolife_shop_state_v1'

export const PROMO_CODES = {
  WELCOME10: 10,
  POTO15: 15,
  HOLIDAY20: 20,
}

const DEFAULT_GIFT_NOTE = () => ({
  to: '',
  from: '',
  message: '',
  emailPreview: false,
})

const DEFAULT_ORDERS = () => [
  {
    id: 'POTO-2026-7910',
    date: 'Nov 18, 2026',
    status: 'Delivered',
    total: 83.0,
    itemsCount: 2,
    paymentMethod: 'card',
    shippingAddress: '123 Nguyen Hue, District 1, Ho Chi Minh City',
    items: [
      {
        name: 'Cây Trầu Bà Lá Lỗ',
        qty: 1,
        price: 49.0,
        variantLabel: 'Medium, Grower, Varies',
        art: 'monstera',
      },
      {
        name: 'Chậu tre Bắc Âu có sọc/vân',
        qty: 1,
        price: 25.0,
        variantLabel: 'Small, Grower, Varies',
        art: 'bamboo-pot',
      },
    ],
  },
]

function loadPersistedShopState() {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(SHOP_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const useShopStore = defineStore('shop', () => {
  const localeStore = useLocaleStore()
  const saved = loadPersistedShopState()

  const wishlistIds = ref(Array.isArray(saved?.wishlistIds) ? saved.wishlistIds : ['p-monstera', 'p-fiddle'])
  const cartItems = ref(Array.isArray(saved?.cartItems) ? saved.cartItems : [])
  const searchQuery = ref('')
  const toastMessage = ref('')
  const newsletterSubscribed = ref(Boolean(saved?.newsletterSubscribed))
  const cartDrawerOpen = ref(false)
  const christmasDelivery = ref(Boolean(saved?.christmasDelivery))
  const giftOptionsOpen = ref(false)
  const giftNote = ref(
    saved?.giftNote && typeof saved.giftNote === 'object'
      ? { ...DEFAULT_GIFT_NOTE(), ...saved.giftNote }
      : DEFAULT_GIFT_NOTE(),
  )
  const appliedPromoCode = ref(typeof saved?.appliedPromoCode === 'string' ? saved.appliedPromoCode : '')
  const user = ref(saved?.user && typeof saved.user === 'object' ? saved.user : null)
  const mockOrders = ref(Array.isArray(saved?.mockOrders) ? saved.mockOrders : DEFAULT_ORDERS())

  let toastTimer = null

  function formatMsg(key, params = {}) {
    let text = localeStore.t(key)
    for (const [k, v] of Object.entries(params)) {
      text = text.replaceAll(`{${k}}`, String(v ?? ''))
    }
    return text
  }

  watch(
    [wishlistIds, cartItems, newsletterSubscribed, christmasDelivery, giftNote, appliedPromoCode, user, mockOrders],
    () => {
      if (typeof window === 'undefined') return
      try {
        window.localStorage.setItem(
          SHOP_STORAGE_KEY,
          JSON.stringify({
            wishlistIds: wishlistIds.value,
            cartItems: cartItems.value,
            newsletterSubscribed: newsletterSubscribed.value,
            christmasDelivery: christmasDelivery.value,
            giftNote: giftNote.value,
            appliedPromoCode: appliedPromoCode.value,
            user: user.value,
            mockOrders: mockOrders.value,
          }),
        )
      } catch {
        // Ignore storage quota or private-mode errors
      }
    },
    { deep: true },
  )

  const isLoggedIn = computed(() => Boolean(user.value))
  const cartCount = computed(() => cartItems.value.reduce((sum, item) => sum + item.qty, 0))

  const preDiscountSubtotal = computed(() =>
    cartItems.value.reduce((sum, item) => sum + (item.compareAt || item.price) * item.qty, 0),
  )

  const freeGiftEligibleSubtotal = computed(() =>
    cartItems.value.reduce((sum, item) => {
      if (item.isGiftSubscription || item.id === 'sub-gift') return sum
      return sum + (item.compareAt || item.price) * item.qty
    }, 0),
  )

  const subtotal = computed(() =>
    cartItems.value.reduce((sum, item) => sum + item.price * item.qty, 0),
  )

  const promoPercent = computed(() => PROMO_CODES[appliedPromoCode.value] || 0)
  const promoDiscount = computed(() =>
    Number(((subtotal.value * promoPercent.value) / 100).toFixed(2)),
  )

  const totalSavings = computed(() => Math.max(0, preDiscountSubtotal.value - subtotal.value))

  const freeGiftUnlocked = computed(
    () => freeGiftEligibleSubtotal.value >= freeGiftRule.threshold && cartItems.value.length > 0,
  )

  const amountToFreeGift = computed(() =>
    Math.max(0, freeGiftRule.threshold - freeGiftEligibleSubtotal.value),
  )

  const shippingFee = computed(() => {
    if (!cartItems.value.length) return 0
    return cartItems.value.every((item) => item.isSubscription) ? 0 : 9.0
  })

  function showToast(message) {
    toastMessage.value = message
    if (toastTimer) clearTimeout(toastTimer)
    toastTimer = setTimeout(() => {
      toastMessage.value = ''
    }, 2600)
  }

  function isWishlisted(id) {
    return wishlistIds.value.includes(id)
  }

  function toggleWishlist(product) {
    const idx = wishlistIds.value.indexOf(product.id)
    if (idx === -1) {
      wishlistIds.value.push(product.id)
      showToast(formatMsg('toasts.savedWishlist', { name: product.name }))
    } else {
      wishlistIds.value.splice(idx, 1)
      showToast(formatMsg('toasts.removedWishlist', { name: product.name }))
    }
  }

  function normalizeVariant(product, variant) {
    if (variant) {
      return {
        size: variant.size || 'M',
        sizeName: variant.sizeName || variant.size || 'Medium',
        potStyle: variant.potStyle || 'Grower',
        potColor: variant.potColor || 'Varies',
        engraving: (variant.engraving || '').trim(),
        price: variant.price ?? product.price,
        compareAt: variant.compareAt ?? product.compareAt ?? null,
        isSubscription: Boolean(variant.isSubscription ?? product.isSubscription),
        isGiftSubscription: Boolean(variant.isGiftSubscription ?? product.isGiftSubscription),
        linkTo: variant.linkTo ?? product.linkTo ?? null,
      }
    }
    const defaultSize =
      product.sizes?.find((s) => s.code === 'M' && s.available) ||
      product.sizes?.find((s) => s.available)
    return {
      size: defaultSize?.code || 'M',
      sizeName: defaultSize?.name || 'Medium',
      potStyle: 'Grower',
      potColor: 'Varies',
      engraving: '',
      price: defaultSize?.price ?? product.price,
      compareAt: defaultSize?.compareAt ?? product.compareAt ?? null,
      isSubscription: Boolean(product.isSubscription),
      isGiftSubscription: Boolean(product.isGiftSubscription),
      linkTo: product.linkTo ?? null,
    }
  }

  function buildLineKey(product, norm) {
    return `${product.id}__${norm.size}__${norm.potStyle}__${norm.potColor}__${norm.engraving.toLowerCase()}`
  }

  function addToCart(product, variant = null) {
    const norm = normalizeVariant(product, variant)
    const lineKey = buildLineKey(product, norm)
    const baseLabel = `${norm.sizeName}, ${norm.potStyle}, ${norm.potColor}`
    const variantLabel = norm.engraving ? `${baseLabel} · “${norm.engraving}”` : baseLabel

    const existing = cartItems.value.find((item) => item.lineKey === lineKey)
    if (existing) {
      if (existing.qty >= cartPolicy.maxQuantityPerItem) {
        showToast(formatMsg('toasts.cartLimit'))
        return
      }
      existing.qty += 1
    } else {
      cartItems.value.push({
        ...product,
        lineKey,
        price: norm.price,
        compareAt: norm.compareAt,
        variantLabel,
        engraving: norm.engraving,
        isSubscription: norm.isSubscription,
        isGiftSubscription: norm.isGiftSubscription,
        linkTo: norm.linkTo,
        qty: 1,
      })
    }
    showToast(formatMsg('toasts.addedToCart', { name: product.name }))
  }

  function updateQuantity(lineKey, delta) {
    const idx = cartItems.value.findIndex((item) => item.lineKey === lineKey)
    if (idx === -1) return
    const nextQty = cartItems.value[idx].qty + delta
    if (nextQty <= 0) {
      cartItems.value.splice(idx, 1)
      return
    }
    if (nextQty > cartPolicy.maxQuantityPerItem) {
      showToast(formatMsg('toasts.cartLimit'))
      return
    }
    cartItems.value[idx].qty = nextQty
  }

  function removeFromCart(lineKey) {
    const idx = cartItems.value.findIndex((item) => item.lineKey === lineKey)
    if (idx !== -1) {
      cartItems.value.splice(idx, 1)
    }
  }

  function applyPromoCode(rawCode) {
    const code = (rawCode || '').trim().toUpperCase()
    if (!code || !PROMO_CODES[code]) {
      showToast(formatMsg('toasts.promoInvalid'))
      return false
    }
    appliedPromoCode.value = code
    showToast(formatMsg('toasts.promoApplied', { code, pct: PROMO_CODES[code] }))
    return true
  }

  function removePromoCode() {
    appliedPromoCode.value = ''
  }

  function placeOrder(details = {}) {
    const discountedSubtotal = Math.max(0, subtotal.value - promoDiscount.value)
    const total = Number((discountedSubtotal + shippingFee.value).toFixed(2))
    const itemsSnapshot = cartItems.value.map((item) => ({
      name: item.name,
      qty: item.qty,
      price: item.price,
      variantLabel: item.variantLabel,
      art: item.art,
    }))
    if (freeGiftUnlocked.value) {
      itemsSnapshot.push({
        name: freeGiftRule.giftItem.name,
        qty: 1,
        price: 0,
        variantLabel: freeGiftRule.giftItem.badge,
        art: freeGiftRule.giftItem.art,
      })
    }

    const itemsCount = itemsSnapshot.reduce((sum, item) => sum + item.qty, 0)
    const randomSuffix = Math.floor(1000 + Math.random() * 9000)
    const id = `POTO-2026-${randomSuffix}`
    const date = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    })

    const newOrder = {
      id,
      date,
      status: 'Confirmed',
      total,
      itemsCount,
      paymentMethod: details.paymentMethod || 'cod',
      shippingAddress: details.shippingAddress || '',
      promoCode: appliedPromoCode.value || null,
      promoDiscount: promoDiscount.value,
      items: itemsSnapshot,
    }
    mockOrders.value = [newOrder, ...mockOrders.value]

    if (user.value) {
      const earnedRoots = Math.round(total * 10)
      user.value = {
        ...user.value,
        rootsPoints: (user.value.rootsPoints || 0) + earnedRoots,
      }
    }

    cartItems.value = []
    appliedPromoCode.value = ''
    christmasDelivery.value = false
    giftOptionsOpen.value = false
    giftNote.value = DEFAULT_GIFT_NOTE()
    showToast(formatMsg('toasts.orderConfirmed', { id }))
    return newOrder
  }

  function subscribeNewsletter(email, discountPct = 10) {
    const cleanEmail = (email || '').trim()
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      showToast(formatMsg('toasts.newsletterInvalid'))
      return false
    }
    newsletterSubscribed.value = true
    const code = discountPct === 15 ? 'POTO15' : 'WELCOME10'
    showToast(formatMsg('toasts.newsletterSuccessCode', { pct: discountPct, code }))
    return true
  }

  function login(email, password) {
    const cleanEmail = (email || '').trim()
    if (!cleanEmail.includes('@') || !password) {
      showToast(formatMsg('toasts.loginInvalid'))
      return false
    }
    const rawName = cleanEmail.split('@')[0].replace(/[._-]+/g, ' ')
    const displayName = rawName.replace(/\b\w/g, (c) => c.toUpperCase())
    user.value = {
      name: displayName || 'Plant Lover',
      phone: '0912 345 678',
      email: cleanEmail,
      address: '123 Nguyen Hue, District 1, Ho Chi Minh City',
      memberSince: 'Nov 2026',
      birthday: '',
      verified: true,
      tier: 'Garden Club Member',
      rootsPoints: 240,
    }
    showToast(formatMsg('toasts.welcomeBack', { name: user.value.name }))
    return true
  }

  function register(payloadOrName, emailArg, passwordArg) {
    const payload =
      typeof payloadOrName === 'object' && payloadOrName !== null
        ? payloadOrName
        : { name: payloadOrName, email: emailArg, password: passwordArg }

    const cleanName = (payload.name || '').trim()
    const cleanEmail = (payload.email || '').trim()
    const cleanPhone = (payload.phone || '').trim()
    const cleanReferral = (payload.referralCode || '').trim().toUpperCase()
    const password = payload.password || ''

    if (cleanName.length < 2 || !cleanEmail.includes('@') || password.length < 6) {
      showToast(formatMsg('toasts.registerInvalid'))
      return false
    }

    const bonusRoots = cleanReferral ? 150 : 100
    user.value = {
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      address: '',
      memberSince: 'Dec 2026',
      birthday: payload.birthday || '',
      referralCode: cleanReferral,
      marketingOptIn: Boolean(payload.marketingOptIn),
      verified: true,
      tier: 'Seedling Member',
      rootsPoints: bonusRoots,
    }
    showToast(formatMsg('toasts.welcomeRegistered', { name: cleanName, points: bonusRoots }))
    return true
  }

  function socialLogin(provider) {
    const isGoogle = provider === 'google'
    const providerName = isGoogle ? 'Google' : 'Facebook'
    user.value = {
      name: isGoogle ? 'Minh Anh Nguyen' : 'Lan Anh Tran',
      phone: isGoogle ? '0938 612 409' : '0909 541 288',
      email: isGoogle ? 'minhanh.nguyen@gmail.com' : 'lananh.tran@facebook.com',
      address: '45 Le Loi, District 1, Ho Chi Minh City',
      memberSince: 'Dec 2026',
      birthday: '',
      verified: true,
      provider,
      tier: 'Garden Club Member',
      rootsPoints: 150,
    }
    showToast(formatMsg('toasts.signedInWith', { provider: providerName }))
    return true
  }

  function updateProfile(updates) {
    if (!user.value) return false
    const nextName = (updates.name ?? user.value.name ?? '').trim()
    if (nextName.length < 2) return false
    user.value = {
      ...user.value,
      name: nextName,
      phone: (updates.phone ?? user.value.phone ?? '').trim(),
      address: (updates.address ?? user.value.address ?? '').trim(),
    }
    return true
  }

  function logout() {
    user.value = null
    showToast(formatMsg('toasts.signedOut'))
  }

  function resetPassword(email) {
    const cleanEmail = (email || '').trim()
    if (!cleanEmail.includes('@')) {
      showToast(formatMsg('toasts.newsletterInvalid'))
      return false
    }
    showToast(formatMsg('toasts.resetLinkSent', { email: cleanEmail }))
    return true
  }

  return {
    wishlistIds,
    cartItems,
    cartCount,
    user,
    isLoggedIn,
    mockOrders,
    preDiscountSubtotal,
    freeGiftEligibleSubtotal,
    subtotal,
    appliedPromoCode,
    promoPercent,
    promoDiscount,
    shippingFee,
    totalSavings,
    freeGiftUnlocked,
    amountToFreeGift,
    searchQuery,
    toastMessage,
    newsletterSubscribed,
    cartDrawerOpen,
    christmasDelivery,
    giftOptionsOpen,
    giftNote,
    isWishlisted,
    toggleWishlist,
    addToCart,
    updateQuantity,
    removeFromCart,
    applyPromoCode,
    removePromoCode,
    placeOrder,
    subscribeNewsletter,
    login,
    register,
    socialLogin,
    updateProfile,
    logout,
    resetPassword,
    showToast,
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useShopStore, import.meta.hot))
}
