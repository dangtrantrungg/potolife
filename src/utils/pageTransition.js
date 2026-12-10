let pendingResolve = null
let safetyTimer = null

/**
 * Delays router scrollBehavior until the leaving page finishes fading out
 * and the incoming page enters DOM at opacity 0, avoiding visible scroll jumps.
 */
export function waitForPageEnter() {
  if (typeof window === 'undefined') return Promise.resolve()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return Promise.resolve()
  }

  return new Promise((resolve) => {
    if (pendingResolve) pendingResolve()
    pendingResolve = () => {
      clearTimeout(safetyTimer)
      pendingResolve = null
      resolve()
    }
    safetyTimer = setTimeout(() => {
      pendingResolve?.()
    }, 260)
  })
}

/**
 * Releases any waiting router scrollBehavior promise as the new view enters.
 */
export function notifyPageEnter() {
  pendingResolve?.()
}
