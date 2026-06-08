import { useEffect, useRef, useState } from 'react'

/**
 * Mirrors the original "reveal on scroll" behaviour: once an element
 * crosses into the viewport it gets marked as revealed and stays that way.
 */
export function useReveal() {
  const ref = useRef(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      setRevealed(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true)
          observer.disconnect()
        }
      },
      { threshold: 0, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return [ref, revealed]
}

export function revealClass(revealed, delay) {
  return `reveal${delay ? ` ${delay}` : ''}${revealed ? ' in' : ''}`
}
