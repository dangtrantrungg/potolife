/**
 * Maps human-readable category/menu labels or nav tab ids to the matching route.
 */
export function collectionRouteForLabel(label) {
  const lower = (label || '').toLowerCase()
  if (lower.includes('garden club')) return '/#garden-club'
  if (lower.includes('pet')) return '/collections/pet-friendly'
  if (lower.includes('best')) return '/collections/best-sellers'
  if (lower.includes('new')) return '/collections/new-arrivals'
  if (lower.includes('holiday') || lower.includes('poinsettia')) return '/collections/holiday'
  if (lower.includes('gift') || lower.includes('personal') || lower.includes('corporate')) {
    return '/collections/plant-gifts'
  }
  if (lower.includes('indoor')) return '/collections/indoor-plants'
  if (lower.includes('patio')) return '/collections/patio-plants'
  return '/collections/all-plants'
}
