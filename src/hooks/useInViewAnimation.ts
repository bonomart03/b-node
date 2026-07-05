import { useEffect, useRef, useState } from 'react'

/**
 * Adds the `animate-fade-in-up` class once the element scrolls into view.
 * Returns a ref to attach and the class string to spread onto the element.
 */
export function useInViewAnimation<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.1,
) {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return {
    ref,
    className: inView ? 'animate-fade-in-up' : 'opacity-0',
  }
}
