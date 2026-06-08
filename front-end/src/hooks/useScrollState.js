import { useEffect, useState } from 'react'

/**
 * Tracks the two scroll thresholds the layout reacts to:
 * the nav switching to its "scrolled" look, and the WhatsApp
 * float button appearing past the first viewport.
 */
export function useScrollState() {
  const [scrolled, setScrolled] = useState(false)
  const [pastHero, setPastHero] = useState(false)

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY
      setScrolled(y > 40)
      setPastHero(y > window.innerHeight * 0.7)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return { scrolled, pastHero }
}
