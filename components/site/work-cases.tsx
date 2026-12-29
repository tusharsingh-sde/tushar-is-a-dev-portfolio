'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Project } from '@/content/types'
import { imageDims } from '@/lib/site-images'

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

  const renderCase = (p: Project, i: number) => (
    <article className={`case${i < 4 ? ' reveal' : ' case--extra'}`} key={p.slug}>
      {/*
        tabIndex -1: keeps one keyboard tab stop per card ("Read the write-up") while still
        giving crawlers and image search a descriptive preview thumbnail and alt text.
      */}
      <Link
        className={`case__shot${p.images?.length ? '' : ' case__shot--none'}${['tars', 'wastevisor'].includes(p.slug) ? ' case__shot--mobile' : ''}`}
        href={`/work/${p.slug}`}
        data-case-shot
        tabIndex={-1}
      >
        {p.images?.length ? (() => {
          const shot = p.images[0]
          const dims = imageDims(shot)
          return (
            /* eslint-disable-next-line @next/next/no-img-element -- static asset, letterboxed into a fixed 16:10 frame */
            <img
              src={shot}
              alt={`${p.name} screenshot — ${p.tagline}`}
              width={dims.width}
              height={dims.height}
              loading="lazy"
              decoding="async"
            />
          )
        })() : (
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
          {(p.slug === 'ase-antriksha' ? p.stack : p.stack.slice(0, 4)).map((s) => (
            <span className="s-chip" key={s}>
              {s}
            </span>
          ))}
        </div>
        {(() => {
          const demo = p.links?.find((l) => /demo/i.test(l.label))
          return (
            <div className="case__actions">
              {demo ? (
                <>
                  <a
                    className="case__go case__go--primary"
                    href={demo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo <span aria-hidden>↗</span>
                  </a>
                  <Link
                    className="case__go case__go--secondary"
                    href={`/work/${p.slug}`}
                  >
                    {readMoreText} <span aria-hidden>→</span>
                  </Link>
                </>
              ) : (
                <Link
                  className="case__go case__go--primary"
                  href={`/work/${p.slug}`}
                >
                  {readMoreText} <span aria-hidden>→</span>
                </Link>
              )}
            </div>
          )
        })()}
      </div>
    </article>
  )

  return (
    <>
      <div className="cases" data-expanded={expanded ? '1' : '0'}>
        {projects.map((p, i) => renderCase(p, i))}
      </div>

      <div className="work__more-wrap">
        {rest.length > 0 && (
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
        )}
        <Link className="work__all-link" href="/work">
          All projects <span aria-hidden>→</span>
        </Link>
      </div>
    </>
  )
}
