import { useEffect, useRef, useState } from 'react'

type ScrollRevealOptions = {
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
}

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: ScrollRevealOptions = {}
) {
  const { threshold = 0.15, rootMargin = '0px 0px -60px 0px', triggerOnce = true } = options
  const ref = useRef<T>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (triggerOnce) {
            observer.unobserve(element)
          }
        } else if (!triggerOnce) {
          setIsVisible(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [threshold, rootMargin, triggerOnce])

  return { ref, isVisible }
}

export function useStaggerReveal<T extends HTMLElement = HTMLDivElement>(count: number, options: ScrollRevealOptions = {}) {
  const containerRef = useRef<T>(null)
  const [visibleItems, setVisibleItems] = useState<boolean[]>(new Array(count).fill(false))
  const { threshold = 0.1, rootMargin = '0px 0px -40px 0px', triggerOnce = true } = options

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Stagger the reveal of each item
          const newVisible = new Array(count).fill(false)
          for (let i = 0; i < count; i++) {
            setTimeout(() => {
              newVisible[i] = true
              setVisibleItems([...newVisible])
            }, i * 120)
          }
          if (triggerOnce) {
            observer.unobserve(container)
          }
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(container)

    return () => {
      observer.unobserve(container)
    }
  }, [count, threshold, rootMargin, triggerOnce])

  return { containerRef, visibleItems }
}
