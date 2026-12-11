import { onMounted, onUpdated, onUnmounted } from 'vue'

/**
 * Scroll-reveal composable using IntersectionObserver + MutationObserver fallback.
 * Safely reveals elements with `.reveal-section` on initial load, route changes, and Vite HMR updates.
 */
export function useReveal(rootRef) {
  let io = null
  let mo = null

  function revealIfInView(el) {
    const rect = el.getBoundingClientRect()
    if (rect.top <= window.innerHeight + 40 && rect.bottom >= -40) {
      el.classList.add('is-visible')
      io?.unobserve(el)
      return true
    }
    return false
  }

  function scanTargets() {
    if (typeof window === 'undefined') return
    const root = rootRef?.value || document
    const targets = root.querySelectorAll('.reveal-section:not(.is-visible)')
    if (!targets.length) return

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'))
      return
    }

    targets.forEach((el) => {
      if (!revealIfInView(el)) {
        io?.observe(el)
      }
    })
  }

  onMounted(() => {
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
              io?.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.01, rootMargin: '0px 0px 40px 0px' },
      )
    }

    scanTargets()

    const root = rootRef?.value
    if (root && 'MutationObserver' in window) {
      mo = new MutationObserver(() => {
        scanTargets()
      })
      mo.observe(root, { childList: true, subtree: true })
    }
  })

  onUpdated(() => {
    scanTargets()
  })

  onUnmounted(() => {
    io?.disconnect()
    mo?.disconnect()
  })
}
