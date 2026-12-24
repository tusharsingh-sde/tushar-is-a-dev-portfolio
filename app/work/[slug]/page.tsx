import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { DocBar, DocFoot } from '@/components/site/doc'
import { Shots } from '@/components/site/shots'
import { ASE_CASE_STUDY } from '@/content/ase-case-study'
import { WORK_EXTRAS } from '@/content/work-extras'
import { buildFor } from '@/lib/lab/doors'
import { rich } from '@/lib/rich'
import { profile, projects, site } from '@/content'
import { breadcrumbLd, jsonLd, projectLd } from '@/lib/seo/json-ld'
import { pageMeta } from '@/lib/seo/meta'
import { SITE_URL } from '@/lib/site'
import { siteFontVars } from '@/lib/site-fonts'

import '../../site.css'

/*
 * One project, as its own page.
 *
 * The canvas is one URL, so a project inside it could not be linked to, could not carry its own
 * social preview, and could not be indexed. This is the flat, linkable version — no JavaScript
 * required to read it.
 *
 * It used to borrow `resume.css`, which made it look like the plain résumé rather than part of
 * the site, and it carried an "Open it on the canvas →" link built on `/?card=<slug>`. That
 * deep link died when the canvas moved to `/canvas` — `/` is the front page now, so it dropped
 * people onto a scrolling page with a query string nothing reads. Removed rather than repointed:
 * the canvas is reachable from the front page, and a project page's job is to explain the
 * project.
 */

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

const find = (slug: string) => projects.find((p) => p.slug === slug)

const PROJECT_SEO: Record<string, { title: string; description: string }> = {
  savageops: {
    title: 'SavageOps — Autonomous AI SRE & LangGraph | Tushar Singh',
    description:
      'SavageOps by Tushar Singh: 4-agent LangGraph AI SRE that catches Grafana/Loki crashes, fails over across 3 LLM providers, roasts commits, and opens PRs.',
  },
  jurixai: {
    title: 'JurixAI — Indian Legal RAG & Trilingual OCR | Tushar Singh',
    description:
      'JurixAI by Tushar Singh: Indian legal AI grounded across 19 bare acts and 6,994 chunks with streaming 30 MB PDF review, dual-engine OCR, and section citations.',
  },
  'roadguard-ai': {
    title: 'RoadGuard AI — Real-Time YOLOv11 Pothole AI | Tushar Singh',
    description:
      'RoadGuard AI by Tushar Singh: Smart India Hackathon finalist using sub-second YOLOv11 and ByteTrack on CPU to detect potholes and file repair reports.',
  },
  tars: {
    title: 'TARS — Voice-First AI Billing & Retail ERP | Tushar Singh',
    description:
      'TARS by Tushar Singh: Gemini Live voice billing and 10-table Neon PostgreSQL ERP in Hinglish, Tanglish, and Marathi with live order validation.',
  },
  'cloudmask-ai': {
    title: 'CloudMask AI — Satellite U-Net Segmentation | Tushar Singh',
    description:
      'CloudMask AI by Tushar Singh: 4-band Landsat 8 U-Net pipeline using near-infrared bands to separate clouds from bright snow at a 0.38% false-positive rate.',
  },
  wastevisor: {
    title: 'WasteVisor — Zero-Login Vision AI Triage | Tushar Singh',
    description:
      'WasteVisor by Tushar Singh: zero-login Gemini Vision and Groq app that classifies household clutter for reuse, repair, resale, compost, or safe disposal.',
  },
  hazardlens: {
    title: 'HazardLens — Real-Time YOLOv8 CCTV Safety | Tushar Singh',
    description:
      'HazardLens by Tushar Singh: Microsoft Build With Bharat 1.0 finalist running dual YOLOv8 models over MJPEG CCTV streams for live fire, smoke, and crowd alerts.',
  },
  'ase-antriksha': {
    title: 'Antriksha Search Engine (ASE-02) — Dual-Space SAR/Optical Retrieval | Tushar Singh',
    description:
      'ASE-02 by Tushar Singh: Dual-space geospatial search across 31,998 SAR & Optical satellite images using Symmetric Dual ConvNeXt-Tiny, RemoteCLIP, and FAISS.',
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = find(slug)
  if (!project) return {}
  const seo = PROJECT_SEO[project.slug]

  return pageMeta({
    path: `/work/${project.slug}`,
    title: seo?.title ?? `${project.name} — ${project.tagline}`,
    description: seo?.description ?? project.lede,
    type: 'article',
    // its own card, from opengraph-image.tsx and twitter-image.tsx beside this file
    ownImage: true,
  })
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = find(slug)
  // dynamicParams is false, so this is only reachable in dev — but a 404 beats a crash
  if (!project) notFound()

  const back = { href: '/work', label: site.workPage.allWork }
  // the Lab's write-up of this project, if a build there links to the same repo or site (and the Lab is public)
  const lab = buildFor(project.links)

  const work = projectLd({
    name: project.name,
    tagline: project.tagline,
    lede: project.lede,
    year: project.year,
    stack: project.stack,
    award: project.award,
    url: `${SITE_URL}/work/${project.slug}`,
    images: project.images?.map((src) => `${SITE_URL}${src}`),
    author: { name: profile.name, origin: SITE_URL },
  })
  const crumbs = breadcrumbLd([
    { name: site.workPage.home, url: SITE_URL },
    { name: site.workPage.indexTitle, url: `${SITE_URL}/work` },
    { name: project.name, url: `${SITE_URL}/work/${project.slug}` },
  ])

  const isAse = project.slug === ASE_CASE_STUDY.slug
  const extras = WORK_EXTRAS[project.slug]
  const demoLink = project.links?.find((l) => /demo/i.test(l.label))
  const repoLink = project.links?.find((l) => /repo|source|github/i.test(l.label))
  const extraLinks = project.links?.filter((l) => l !== demoLink && l !== repoLink) ?? []
  const hasTopActions = Boolean(demoLink || repoLink || extraLinks.length > 0)

  return (
    <main data-scroll-page className={`site ${siteFontVars}`}>
      {/*
        * Generated from content, which is edited at /edit: jsonLd() escapes <, so a field holding
        * </script> cannot end the script early.
        */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(work) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(crumbs) }} />

      <DocBar back={back} />

      <article className="doc">
        <p className="doc__meta">
          {project.year} · {project.kind}
        </p>
        <h1>{project.name}</h1>
        <p className="doc__tag">{project.tagline}</p>
        {project.award ? <p className="case__award">🏆 {project.award}</p> : null}
        <p className="doc__lede">{project.lede}</p>

        {hasTopActions ? (
          <div className="doc__topcta">
            <div className="doc__topactions">
              {demoLink ? (
                <a
                  className="doc__action doc__action--primary"
                  href={demoLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo <span aria-hidden>↗</span>
                </a>
              ) : null}

              {repoLink ? (
                demoLink ? (
                  <a
                    className="doc__action doc__action--ghicon"
                    href={repoLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View GitHub repository"
                    title="GitHub Repository"
                  >
                    <GitHubIcon size={22} />
                  </a>
                ) : (
                  <a
                    className="doc__action doc__action--secondary doc__action--repo"
                    href={repoLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GitHubIcon size={20} />
                    <span>GitHub</span>
                    <span aria-hidden>↗</span>
                  </a>
                )
              ) : null}

              {extraLinks.map((extra) => (
                <a
                  key={extra.href}
                  className="doc__action doc__action--secondary"
                  href={extra.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {extra.label} <span aria-hidden>↗</span>
                </a>
              ))}
            </div>
            {extras?.runtimeNote ? <p className="doc__coldnote">{extras.runtimeNote}</p> : null}
          </div>
        ) : null}

        {project.images?.length ? (
          <Shots
            images={project.images}
            captions={extras?.captions}
            alt={`${project.name} screenshot`}
            mobile={['tars', 'wastevisor'].includes(project.slug)}
          />
        ) : null}

        <div className="doc__body">
          {isAse ? (
            <div className="doc__sections">
              <section>
                <h2>{ASE_CASE_STUDY.overview.heading}</h2>
                <p className="doc__section-lead">{ASE_CASE_STUDY.overview.lead}</p>
                <ul className="doc__points">
                  {ASE_CASE_STUDY.overview.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2>{ASE_CASE_STUDY.dualSpace.heading}</h2>
                <ul className="doc__points">
                  {ASE_CASE_STUDY.dualSpace.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2>{ASE_CASE_STUDY.evaluation.heading}</h2>
                <p className="doc__section-lead">{ASE_CASE_STUDY.evaluation.splitSummary}</p>
                <div className="doc__table-wrap">
                  <table className="doc__table">
                    <thead>
                      <tr>
                        <th scope="col">Stage / Model</th>
                        <th scope="col">Route</th>
                        <th scope="col">R@1</th>
                        <th scope="col">R@10</th>
                        <th scope="col">R@50</th>
                        <th scope="col">MRR@50</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ASE_CASE_STUDY.evaluation.rows.map((row) => (
                        <tr
                          key={`${row.stage}-${row.route}`}
                          className={row.highlight ? 'is-best' : undefined}
                        >
                          <td>{row.stage}</td>
                          <td className="doc__mono">{row.route}</td>
                          <td className="doc__num">{row.r1}</td>
                          <td className="doc__num">{row.r10}</td>
                          <td className="doc__num">{row.r50}</td>
                          <td className="doc__num">{row.mrr50}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="doc__note">{ASE_CASE_STUDY.evaluation.candidNote}</p>
              </section>

              <section>
                <h2>{ASE_CASE_STUDY.engineering.heading}</h2>
                <ul className="doc__points">
                  {ASE_CASE_STUDY.engineering.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2>{ASE_CASE_STUDY.limitations.heading}</h2>
                <ul className="doc__points">
                  {ASE_CASE_STUDY.limitations.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </section>
            </div>
          ) : (
            <section>
              <h2>{site.workPage.whatItDoes}</h2>
              <ul className="doc__points">
                {project.highlights.map((h, i) => (
                  <li key={i}>{rich(h)}</li>
                ))}
              </ul>
            </section>
          )}

          <aside className="doc__side">
            <h2>{site.workPage.builtWith}</h2>
            <div className="s-chips">
              {project.stack.map((n) => (
                <span className="s-chip" key={n}>
                  {n}
                </span>
              ))}
            </div>

            {lab ? (
              <p className="doc__lab" data-lab-door>
                {/* a full page load: the Lab runs its own motion and look */}
                <a href={lab.href}>
                  {site.workPage.howBuilt} <span aria-hidden>→</span>
                </a>
              </p>
            ) : null}
          </aside>
        </div>

        <DocFoot back={{ href: '/work', label: site.workPage.backToWork }} />
      </article>
    </main>
  )
}

function GitHubIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}
