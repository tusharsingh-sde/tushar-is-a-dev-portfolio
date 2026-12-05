'use client'

import { useEffect, useId, useRef, useState, useSyncExternalStore, type MouseEvent, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'

import { siteFontVars } from '@/lib/site-fonts'

const COMPACT_QUERY = '(max-width: 768px), (pointer: coarse)'

const subscribeNoop = () => () => {}

function subscribeCompact(callback: () => void) {
  const mql = window.matchMedia(COMPACT_QUERY)
  mql.addEventListener('change', callback)
  return () => mql.removeEventListener('change', callback)
}

function filenameFromPath(src: string): string {
  const clean = src.split(/[?#]/)[0] ?? ''
  return clean.split('/').filter(Boolean).pop() || 'resume.pdf'
}

export interface ResumeTriggerProps {
  href: string
  className?: string
  ariaLabel?: string
  children: ReactNode
}

/**
 * Interactive trigger for portfolio résumé links.
 * Left clicks open an in-page PDF preview modal; modified or middle clicks follow the link natively,
 * and progressive enhancement works even before hydration without forcing an immediate download.
 */
export function ResumeTrigger({ href, className, ariaLabel, children }: ResumeTriggerProps) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLAnchorElement>(null)

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    setOpen(true)
  }

  return (
    <>
      <a
        ref={triggerRef}
        className={className}
        href={href}
        aria-label={ariaLabel}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={handleClick}
      >
        {children}
      </a>

      <ResumePreviewModal
        open={open}
        src={href}
        onClose={() => setOpen(false)}
        returnFocusTo={triggerRef}
      />
    </>
  )
}

export interface ResumePreviewModalProps {
  open: boolean
  src: string
  onClose: () => void
  returnFocusTo?: RefObject<HTMLElement | null>
}

/**
 * Neo-brutalist in-page PDF preview modal scoped under `.site` theme tokens.
 * Renders an inline desktop iframe preview and switches to an explicit Open/Download card on mobile
 * and touch viewports where embedded PDF iframes render unreliably.
 */
export function ResumePreviewModal({ open, src, onClose, returnFocusTo }: ResumePreviewModalProps) {
  const titleId = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const wasOpenRef = useRef(false)
  const lastFocusedRef = useRef<HTMLElement | null>(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  )

  const isCompact = useSyncExternalStore(
    subscribeCompact,
    () => window.matchMedia(COMPACT_QUERY).matches,
    () => false,
  )

  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false
        const target = returnFocusTo?.current ?? lastFocusedRef.current
        requestAnimationFrame(() => target?.focus())
      }
      return
    }

    wasOpenRef.current = true
    lastFocusedRef.current =
      returnFocusTo?.current ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null)
    document.documentElement.setAttribute('data-resume-modal', '1')

    const raf = requestAnimationFrame(() => {
      closeRef.current?.focus()
    })

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onCloseRef.current()
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return
      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      ).filter((el) => el.offsetParent !== null || el === closeRef.current)
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('keydown', onKeyDown)
      document.documentElement.removeAttribute('data-resume-modal')
    }
  }, [open, returnFocusTo])

  if (!mounted || !open) return null

  const filename = filenameFromPath(src)

  return createPortal(
    <div className={`site resume-modal__root ${siteFontVars}`} data-open="1">
      <div className="resume-modal__scrim" aria-hidden="true" onClick={onClose} />

      <div
        className="resume-modal"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
      >
        <div
          ref={panelRef}
          className="resume-modal__panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          data-compact={isCompact ? '1' : '0'}
        >
          <header className="resume-modal__bar">
            <div className="resume-modal__titlegroup">
              <h2 id={titleId} className="resume-modal__title">
                Résumé
              </h2>
              <span className="resume-modal__file">{filename}</span>
            </div>

            <div className="resume-modal__actions">
              {!isCompact ? (
                <>
                  <a
                    className="resume-modal__btn"
                    href={src}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in New Tab <span aria-hidden>↗</span>
                  </a>
                  <a
                    className="resume-modal__btn resume-modal__btn--primary"
                    href={src}
                    download={filename}
                  >
                    Download PDF <span aria-hidden>↓</span>
                  </a>
                </>
              ) : null}

              <button
                ref={closeRef}
                type="button"
                className="resume-modal__close"
                aria-label="Close résumé preview"
                onClick={onClose}
              >
                <CloseIcon />
              </button>
            </div>
          </header>

          <div className="resume-modal__body">
            {isCompact ? (
              <div className="resume-modal__fallback">
                <span className="resume-modal__badge">PDF PREVIEW</span>
                <p className="resume-modal__fallback-title">{filename}</p>
                <p className="resume-modal__fallback-copy">
                  Mobile browsers don&apos;t reliably render multi-page PDFs inline. Open it in your browser&apos;s native viewer or download a copy directly.
                </p>
                <div className="resume-modal__fallback-actions">
                  <a
                    className="resume-modal__btn resume-modal__btn--primary"
                    href={src}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View PDF in Browser <span aria-hidden>↗</span>
                  </a>
                  <a
                    className="resume-modal__btn"
                    href={src}
                    download={filename}
                  >
                    Download PDF <span aria-hidden>↓</span>
                  </a>
                </div>
              </div>
            ) : (
              <iframe
                className="resume-modal__frame"
                src={`${src}#view=FitH&toolbar=1`}
                title="Tushar Singh résumé PDF preview"
              />
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

function CloseIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M3 3l10 10M13 3L3 13" />
    </svg>
  )
}
