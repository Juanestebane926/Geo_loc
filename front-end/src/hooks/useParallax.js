import { useEffect, useRef } from 'react'

/**
 * Lightweight scroll parallax for the hero halos/rings.
 * `rate` mirrors the original `data-par` values (roughly -0.2..0.2).
 */
export function useParallax(rate) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return undefined

    let ticking = false
    function apply() {
      const rect = node.getBoundingClientRect()
      const vh = window.innerHeight
      const center = rect.top + rect.height / 2
      const rel = (center - vh / 2) / vh
      node.style.transform = `translate3d(0, ${(rel * rate * 130).toFixed(1)}px, 0)`
      ticking = false
    }
    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(apply)
        ticking = true
      }
    }

    apply()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [rate])

  return ref
}
