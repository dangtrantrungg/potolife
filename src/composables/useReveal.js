import { onMounted, onUnmounted } from 'vue'

/**
 * Scroll-reveal composable using a single IntersectionObserver instance.
 * Automatically reveals elements with `.reveal-section` as they enter the viewport.
 */
export function useReveal(rootRef) {
  let observer = null

  onMounted(() => {
    const root = rootRef?.value || document
    const targets = root.querySelectorAll('.reveal-section')

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'))
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer?.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    )

    targets.forEach((el) => observer.observe(el))
  })

  onUnmounted(() => {
    observer?.disconnect()
  })
}
