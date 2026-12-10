/**
 * Maps human-readable category/menu/footer labels to the matching storefront route.
 */
export function collectionRouteForLabel(label) {
  const lower = (label || '').toLowerCase()
  if (lower.includes('subscription') || lower.includes('plant club')) return '/subscriptions'
  if (lower.includes('corporate')) return '/corporate-gifting'
  if (lower.includes('garden club')) return '/garden-club'
  if (lower.includes('quiz') || lower.includes('calculator')) return '/plant-quiz'
  if (lower.includes('journal') || lower.includes('care & accessories')) return '/journal'
  if (lower.includes('about') || lower.includes('nursery') || lower.includes('sustainability')) return '/about'
  if (
    lower.includes('guarantee') ||
    lower.includes('shipping') ||
    lower.includes('faq') ||
    lower.includes('return') ||
    lower.includes('winter') ||
    lower.includes('track') ||
    lower.includes('accessibility') ||
    lower.includes('privacy')
  ) {
    return '/shipping-faq'
  }
  if (lower.includes('pet')) return '/collections/pet-friendly'
  if (lower.includes('best')) return '/collections/best-sellers'
  if (lower.includes('new')) return '/collections/new-arrivals'
  if (lower.includes('holiday') || lower.includes('poinsettia')) return '/collections/holiday'
  if (lower.includes('gift') || lower.includes('personal')) return '/collections/plant-gifts'
  if (lower.includes('indoor')) return '/collections/indoor-plants'
  if (lower.includes('patio')) return '/collections/patio-plants'
  return '/collections/all-plants'
}
