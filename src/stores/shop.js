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

  let toastTimer = null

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

  return {
    wishlistIds,
    cartItems,
    cartCount,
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
    showToast,
  }
})
