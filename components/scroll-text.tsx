'use client'

import { useEffect, useRef } from 'react'

/**
 * ScrollText — 3rd animation type
 *
 * Wraps each word in an overflow:hidden clip box. When the element enters
 * the viewport, each word's inner span slides up from below with a
 * per-word stagger (default 55 ms).
 */
export function ScrollText({
  children,
  className = '',
  tag: Tag = 'h2',
  staggerMs = 55,
  baseDelayMs = 0,
}: {
  children: string
  className?: string
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'
  staggerMs?: number
  baseDelayMs?: number
}) {
  const containerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const wordSpans = el.querySelectorAll<HTMLSpanElement>('.scroll-word')

    const triggerReveal = () => {
      wordSpans.forEach((span, i) => {
        const inner = span.querySelector<HTMLSpanElement>('.scroll-word-inner')
        if (inner) {
          inner.style.transitionDelay = `${baseDelayMs + i * staggerMs}ms`
        }
        requestAnimationFrame(() => {
          span.classList.add('scroll-word--visible')
        })
      })
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            triggerReveal()
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.05 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [staggerMs, baseDelayMs])

  const words = children.split(' ')

  return (
    // @ts-expect-error dynamic tag ref typing
    <Tag ref={containerRef} className={className} aria-label={children}>
      {words.map((word, i) => (
        <span key={i} className="scroll-word" aria-hidden="true">
          <span className="scroll-word-inner">{word}</span>
          {/* Non-breaking space between words so wrapping looks right */}
          {i < words.length - 1 && '\u00a0'}
        </span>
      ))}
    </Tag>
  )
}

