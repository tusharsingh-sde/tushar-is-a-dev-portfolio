'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Project } from '@/content/types'

/**
 * Renders the flagship cases on the landing page.
 *
 * Shows the first 4 projects primarily, in their authored order.
 * The remaining projects are revealed interactively under the
 * "See more of my built stuff" button.
 */
export function WorkCases({
  projects,
  readMoreText,
}: {
  projects: readonly Project[]
  readMoreText: string
}) {
  const [expanded, setExpanded] = useState(false)
  const featured = projects.slice(0, 4)
  const rest = projects.slice(4)

  const toggle = () => {
    setExpanded((prev) => {
      const next = !prev
      if (typeof window !== 'undefined') {
        setTimeout(() => {
          window.dispatchEvent(new Event('resize'))
        }, 60)
      }
      return next
    })
  }

  const renderCase = (p: Project, i: number, isExtra = false) => (
    <article className={`case reveal${isExtra ? ' case--expanded' : ''}`} key={p.slug}>
      {/*
        aria-hidden + tabindex -1: the picture is decorative here because the "Read the
        write-up" link below goes to the same place. Two tab stops to one destination is
        noise for a keyboard or screen-reader user.
      */}
      <Link
        className={`case__shot${p.images?.length ? '' : ' case__shot--none'}${['tars', 'wastevisor'].includes(p.slug) ? ' case__shot--mobile' : ''}`}
        href={`/work/${p.slug}`}
        data-case-shot
        tabIndex={-1}
        aria-hidden
      >
        {p.images?.length ? (
          /* eslint-disable-next-line @next/next/no-img-element -- static asset, letterboxed into a fixed 16:10 frame */
          <img src={p.images[0]} alt="" loading="lazy" />
        ) : (
          <span>{p.name}</span>
        )}
      </Link>

      <div className="case__body">
        <p className="case__no">
          {String(i + 1).padStart(2, '0')} / {p.year} · {p.kind}
        </p>
        <h3>{p.name}</h3>
        <p className="case__tag">{p.tagline}</p>
        <p className="case__lede">{p.lede}</p>
        {p.award ? <p className="case__award">🏆 {p.award}</p> : null}
        <div className="s-chips">
          {p.stack.slice(0, 4).map((s) => (
            <span className="s-chip" key={s}>
              {s}
            </span>
          ))}
        </div>
        <Link className="case__go" href={`/work/${p.slug}`}>
          {readMoreText} <span aria-hidden>→</span>
        </Link>
      </div>
    </article>
  )

  return (
    <>
      <div className="cases">
        {featured.map((p, i) => renderCase(p, i))}
        {expanded && rest.map((p, i) => renderCase(p, i + 4, true))}
      </div>

      {rest.length > 0 && (
        <div className="work__more-wrap">
          <button
            type="button"
            className="work__more-btn"
            onClick={toggle}
            aria-expanded={expanded}
          >
            <span>{expanded ? 'Show fewer projects' : 'See more of my built stuff'}</span>
            <span className="work__more-icon" aria-hidden>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  transform: expanded ? 'rotate(180deg)' : 'none',
                  transition: 'transform 240ms var(--ease-out)',
                }}
              >
                <path d="M4 6l4 4 4-4" />
              </svg>
            </span>
          </button>
        </div>
      )}
    </>
  )
}
