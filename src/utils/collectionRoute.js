/**
 * Maps human-readable category/menu/footer labels to the matching storefront route.
 */
export function collectionRouteForLabel(label) {
  const lower = (label || '').toLowerCase()
  if (lower.includes('subscription') || lower.includes('plant club') || lower.includes('gift 3 months')) {
    return '/subscriptions'
  }
  if (lower.includes('corporate')) return '/corporate-gifting'
  if (lower.includes('garden club')) return '/garden-club'
  if (lower.includes('quiz') || lower.includes('calculator')) return '/plant-quiz'
  if (lower.includes('journal') || lower.includes('care accessories') || lower.includes('care & accessories')) {
    return '/journal'
  }
  if (lower.includes('about') || lower.includes('nursery') || lower.includes('sustainability')) {
    return '/about'
  }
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
  if (lower.includes('holiday') || lower.includes('poinsettia') || lower.includes('pine') || lower.includes('wreath')) {
    return '/collections/holiday'
  }
  if (lower.includes('under $50')) {
    return { path: '/collections/all-plants', query: { price: 'under-45' } }
  }
  if (lower.includes('easy care')) {
    return { path: '/collections/all-plants', query: { care: 'Easy' } }
  }
  if (lower.includes('low light')) {
    return { path: '/collections/all-plants', query: { light: 'Low / Shade' } }
  }
  if (lower.includes('monstera')) {
    return { path: '/collections/all-plants', query: { q: 'monstera' } }
  }
  if (lower.includes('orchid')) {
    return { path: '/collections/all-plants', query: { q: 'orchid' } }
  }
  if (lower.includes('snake')) {
    return { path: '/collections/all-plants', query: { q: 'snake' } }
  }
  if (lower.includes('ficus')) {
    return { path: '/collections/all-plants', query: { q: 'ficus' } }
  }
  if (lower.includes('succulent')) {
    return { path: '/collections/all-plants', query: { q: 'succulent' } }
  }
  if (lower.includes('gift') || lower.includes('personal')) return '/collections/plant-gifts'
  if (lower.includes('indoor') || lower.includes('living room') || lower.includes('bedroom') || lower.includes('desk')) {
    return '/collections/indoor-plants'
  }
  if (lower.includes('patio')) return '/collections/patio-plants'
  return '/collections/all-plants'
}
