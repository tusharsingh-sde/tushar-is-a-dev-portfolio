'use client'

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'

import { imageDims } from '@/lib/site-images'
import { prefersReducedMotion } from '@/lib/site-motion'

/**
 * Project screenshots on a document page.
 *
 * Built on native horizontal `scroll-snap` so touch swiping works smoothly out of the box.
 * Supports mobile next-slide peek, interactive pill pagination dots, desktop mouse drag, keyboard
 * arrow navigation, and a single subtle entrance nudge on first viewport intersection.
 */
export function Shots({
  images,
  captions,
  alt,
  mobile = false,
}: {
  images: readonly string[]
  captions?: readonly string[]
  alt: string
  mobile?: boolean
}) {
  const track = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const indexRef = useRef(0)
  const many = images.length > 1

  const isNudgingRef = useRef(false)
  const nudgeRafRef = useRef(0)
  const nudgeTimerRef = useRef(0)
  const nudgeCancelledRef = useRef(false)
  const hasNudgedRef = useRef(false)
  const programmaticTargetRef = useRef<number | null>(null)
  const programmaticTimerRef = useRef(0)

  const restoreTrackBehavior = useCallback(() => {
    const el = track.current
    if (!el) return
    el.style.scrollSnapType = ''
    el.style.scrollBehavior = ''
    delete el.dataset.dragging
  }, [])

  const clearProgrammatic = useCallback(() => {
    programmaticTargetRef.current = null
    if (programmaticTimerRef.current) {
      window.clearTimeout(programmaticTimerRef.current)
      programmaticTimerRef.current = 0
    }
  }, [])

  const cancelNudge = useCallback(() => {
    nudgeCancelledRef.current = true
    if (nudgeTimerRef.current) {
      window.clearTimeout(nudgeTimerRef.current)
      nudgeTimerRef.current = 0
    }
    if (nudgeRafRef.current) {
      cancelAnimationFrame(nudgeRafRef.current)
      nudgeRafRef.current = 0
    }
    if (isNudgingRef.current) {
      isNudgingRef.current = false
      restoreTrackBehavior()
    }
  }, [restoreTrackBehavior])

  const syncIndex = useCallback(() => {
    const el = track.current
    if (!el || isNudgingRef.current || el.clientWidth <= 0) return

    const slideCount = el.children.length
    if (slideCount === 0) return

    if (el.scrollWidth > el.clientWidth && el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) {
      const last = slideCount - 1
      if (last !== indexRef.current) {
        indexRef.current = last
        setIndex(last)
      }
      return
    }

    const padLeft = parseFloat(getComputedStyle(el).paddingLeft) || 0
    const currentLeft = el.scrollLeft
    let best = 0
    let bestDist = Infinity
    for (let i = 0; i < slideCount; i++) {
      const child = el.children[i] as HTMLElement
      const slideLeft = Math.max(0, child.offsetLeft - padLeft)
      const dist = Math.abs(slideLeft - currentLeft)
      if (dist < bestDist) {
        bestDist = dist
        best = i
      }
    }
    if (best !== indexRef.current) {
      indexRef.current = best
      setIndex(best)
    }
  }, [])

  const go = useCallback((to: number) => {
    cancelNudge()
    const el = track.current
    if (!el) return
    const clamped = Math.max(0, Math.min(to, images.length - 1))
    const target = el.children[clamped] as HTMLElement | undefined
    if (!target) return

    const padLeft = parseFloat(getComputedStyle(el).paddingLeft) || 0
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth)
    const targetLeft = Math.min(Math.max(0, target.offsetLeft - padLeft), maxScroll)

    indexRef.current = clamped
    setIndex(clamped)

    const reduced = prefersReducedMotion()
    clearProgrammatic()
    if (!reduced && Math.abs(el.scrollLeft - targetLeft) > 4) {
      programmaticTargetRef.current = targetLeft
      programmaticTimerRef.current = window.setTimeout(() => {
        clearProgrammatic()
        syncIndex()
      }, 650)
    }

    el.scrollTo({
      left: targetLeft,
      behavior: reduced ? 'auto' : 'smooth',
    })
  }, [cancelNudge, clearProgrammatic, images.length, syncIndex])

  useEffect(() => {
    const el = track.current
    if (!el || !many) return

    let scrollRaf = 0

    const onScroll = () => {
      if (isNudgingRef.current) return
      if (programmaticTargetRef.current !== null) {
        if (Math.abs(el.scrollLeft - programmaticTargetRef.current) <= 4) {
          clearProgrammatic()
        } else {
          return
        }
      }
      if (scrollRaf) return
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0
        syncIndex()
      })
    }

    const onScrollEnd = () => {
      if (isNudgingRef.current) return
      clearProgrammatic()
      if (scrollRaf) {
        cancelAnimationFrame(scrollRaf)
        scrollRaf = 0
      }
      syncIndex()
    }

    const onUserInput = () => {
      cancelNudge()
      clearProgrammatic()
    }

    el.addEventListener('scroll', onScroll, { passive: true })
    el.addEventListener('scrollend', onScrollEnd, { passive: true })
    el.addEventListener('touchstart', onUserInput, { passive: true })
    el.addEventListener('pointerdown', onUserInput, { passive: true })
    el.addEventListener('wheel', onUserInput, { passive: true })

    let observer: IntersectionObserver | null = null
    if (!prefersReducedMotion()) {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0]
          if (!entry?.isIntersecting || hasNudgedRef.current || nudgeCancelledRef.current) return
          if (el.scrollLeft > 2 || el.scrollWidth <= el.clientWidth) return

          hasNudgedRef.current = true
          observer?.disconnect()

          isNudgingRef.current = true
          el.style.scrollSnapType = 'none'
          el.style.scrollBehavior = 'auto'
          const start = performance.now()
          const duration = 450

          nudgeTimerRef.current = window.setTimeout(() => {
            nudgeTimerRef.current = 0
            if (isNudgingRef.current) {
              if (nudgeRafRef.current) {
                cancelAnimationFrame(nudgeRafRef.current)
                nudgeRafRef.current = 0
              }
              isNudgingRef.current = false
              el.scrollLeft = 0
              restoreTrackBehavior()
              syncIndex()
            }
          }, duration + 100)

          const tick = (now: number) => {
            if (nudgeCancelledRef.current) {
              if (nudgeTimerRef.current) {
                window.clearTimeout(nudgeTimerRef.current)
                nudgeTimerRef.current = 0
              }
              nudgeRafRef.current = 0
              isNudgingRef.current = false
              restoreTrackBehavior()
              return
            }
            const t = Math.min(1, (now - start) / duration)
            el.scrollLeft = Math.sin(Math.PI * t) * 18
            if (t < 1) {
              nudgeRafRef.current = requestAnimationFrame(tick)
            } else {
              if (nudgeTimerRef.current) {
                window.clearTimeout(nudgeTimerRef.current)
                nudgeTimerRef.current = 0
              }
              el.scrollLeft = 0
              nudgeRafRef.current = 0
              isNudgingRef.current = false
              restoreTrackBehavior()
              syncIndex()
            }
          }

          nudgeRafRef.current = requestAnimationFrame(tick)
        },
        { threshold: 0.6 },
      )

      observer.observe(el)
    }

    return () => {
      observer?.disconnect()
      el.removeEventListener('scroll', onScroll)
      el.removeEventListener('scrollend', onScrollEnd)
      el.removeEventListener('touchstart', onUserInput)
      el.removeEventListener('pointerdown', onUserInput)
      el.removeEventListener('wheel', onUserInput)
      if (scrollRaf) {
        cancelAnimationFrame(scrollRaf)
      }
      clearProgrammatic()
      cancelNudge()
    }
  }, [cancelNudge, clearProgrammatic, many, restoreTrackBehavior, syncIndex])

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    cancelNudge()
    clearProgrammatic()
    if (!many || e.pointerType !== 'mouse' || e.button !== 0) return
    const el = track.current
    if (!el) return

    const startX = e.clientX
    const startLeft = el.scrollLeft
    const dragStartIdx = indexRef.current
    let moved = false

    const onMove = (ev: globalThis.PointerEvent) => {
      const dx = ev.clientX - startX
      if (!moved && Math.abs(dx) > 4) {
        moved = true
        el.dataset.dragging = '1'
        el.style.scrollSnapType = 'none'
        el.style.scrollBehavior = 'auto'
      }
      if (moved) {
        el.scrollLeft = startLeft - dx
      }
    }

    const onUp = (ev: globalThis.PointerEvent) => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      restoreTrackBehavior()
      if (!moved) return
      const dx = ev.clientX - startX
      if (dx < -48) go(dragStartIdx + 1)
      else if (dx > 48) go(dragStartIdx - 1)
      else go(dragStartIdx)
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!many) return
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(index - 1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(index + 1)
    }
  }

  return (
    <div
      className={`shots${mobile ? ' shots--mobile' : ''}${many ? ' shots--many' : ''}`}
      onKeyDown={onKeyDown}
    >
      <div
        className="shots__track"
        ref={track}
        onPointerDown={onPointerDown}
      >
        {images.map((src, i) => {
          const dims = imageDims(src)
          const caption = captions?.[i]
          return (
            <div className="shots__slide" key={src}>
              {/* eslint-disable-next-line @next/next/no-img-element -- static asset, fitted into a fixed frame */}
              <img
                src={src}
                alt={caption ?? (many ? `${alt} — ${i + 1} of ${images.length}` : alt)}
                width={dims.width}
                height={dims.height}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                draggable={false}
              />
            </div>
          )
        })}
      </div>

      {captions?.[index] ? (
        <p className="shots__caption" aria-live="polite">
          {captions[index]}
        </p>
      ) : null}

      {many ? (
        <div className="shots__bar">
          <button
            type="button"
            onClick={() => go(index - 1)}
            disabled={index === 0}
            aria-label="Previous screenshot"
          >
            <span aria-hidden>←</span>
          </button>

          <div className="shots__dots" role="group" aria-label="Slide pagination">
            {images.map((src, i) => (
              <button
                type="button"
                key={src}
                className="shots__dot"
                aria-label={`Go to slide ${i + 1} of ${images.length}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => go(i)}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(index + 1)}
            disabled={index === images.length - 1}
            aria-label="Next screenshot"
          >
            <span aria-hidden>→</span>
          </button>
        </div>
      ) : null}
    </div>
  )
}
