import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { freeGiftRule, cartPolicy } from '@/data/cartData'

export const useShopStore = defineStore('shop', () => {
  const wishlistIds = ref(['p-monstera', 'p-fiddle'])
  const cartItems = ref([])
  const searchQuery = ref('')
  const toastMessage = ref('')
  const newsletterSubscribed = ref(false)
  const cartDrawerOpen = ref(false)
  const christmasDelivery = ref(false)
  const giftOptionsOpen = ref(false)
  const giftNote = ref({
    to: '',
    from: '',
    message: '',
    emailPreview: false,
  })
  const user = ref(null)
  const mockOrders = ref([
    {
      id: 'POTO-2026-7910',
      date: 'Nov 18, 2026',
      status: 'Delivered',
      total: 83.0,
      itemsCount: 2,
    },
  ])

  let toastTimer = null

  const isLoggedIn = computed(() => Boolean(user.value))
  const cartCount = computed(() => cartItems.value.reduce((sum, item) => sum + item.qty, 0))

  // Lively Root calculates the $75+ free gift threshold from pre-discount subtotal.
  const preDiscountSubtotal = computed(() =>
    cartItems.value.reduce((sum, item) => sum + (item.compareAt || item.price) * item.qty, 0),
  )

  const subtotal = computed(() =>
    cartItems.value.reduce((sum, item) => sum + item.price * item.qty, 0),
  )

  const totalSavings = computed(() => Math.max(0, preDiscountSubtotal.value - subtotal.value))

  const freeGiftUnlocked = computed(
    () => preDiscountSubtotal.value >= freeGiftRule.threshold && cartItems.value.length > 0,
  )

  const amountToFreeGift = computed(() =>
    Math.max(0, freeGiftRule.threshold - preDiscountSubtotal.value),
  )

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
      showToast(`Saved "${product.name}" to your wishlist`)
    } else {
      wishlistIds.value.splice(idx, 1)
      showToast(`Removed "${product.name}" from wishlist`)
    }
  }

  function buildLineKey(product, variant) {
    if (!variant) return product.id
    return `${product.id}__${variant.size || 'M'}__${variant.potStyle || 'Grower'}__${variant.potColor || 'Varies'}`
  }

  function addToCart(product, variant = null) {
    const lineKey = buildLineKey(product, variant)
    const unitPrice = variant?.price ?? product.price
    const unitCompareAt = variant?.compareAt ?? product.compareAt ?? null
    const variantLabel = variant
      ? `${variant.sizeName || variant.size}, ${variant.potStyle}, ${variant.potColor}`
      : 'Medium, Grower, Varies'

    const existing = cartItems.value.find((item) => item.lineKey === lineKey)
    if (existing) {
      if (existing.qty >= cartPolicy.maxQuantityPerItem) {
        showToast(cartPolicy.limitNotice)
        return
      }
      existing.qty += 1
    } else {
      cartItems.value.push({
        ...product,
        lineKey,
        price: unitPrice,
        compareAt: unitCompareAt,
        variantLabel,
        qty: 1,
      })
    }
    showToast(`Added "${product.name}" to cart`)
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
      showToast(cartPolicy.limitNotice)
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

  function subscribeNewsletter(email) {
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address')
      return false
    }
    newsletterSubscribed.value = true
    showToast('Welcome to potolife! Check your inbox for 10% off.')
    return true
  }

  function login(email, password) {
    const cleanEmail = (email || '').trim()
    if (!cleanEmail.includes('@') || !password) {
      showToast('Please enter a valid email and password')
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
    showToast(`Welcome back, ${user.value.name}!`)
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
      showToast('Please complete all required registration fields')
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
    showToast(`Welcome to potolife, ${cleanName}! (+${bonusRoots} bonus Roots)`)
    return true
  }

  function socialLogin(provider) {
    const isGoogle = provider === 'google'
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
    showToast(`Signed in with ${isGoogle ? 'Google' : 'Facebook'}!`)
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
    showToast('Signed out of your account')
  }

  function resetPassword(email) {
    const cleanEmail = (email || '').trim()
    if (!cleanEmail.includes('@')) {
      showToast('Please enter a valid email address')
      return false
    }
    showToast(`Password reset link sent to ${cleanEmail}`)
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
    subtotal,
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
