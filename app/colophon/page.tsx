import type { Metadata } from 'next'

import { ProsePage } from '@/components/site/prose-page'
import { getLab } from '@/lib/lab/content'
import { pageHead } from '@/lib/lab/pages'
import { pageMeta } from '@/lib/seo/meta'

import '../site.css'
import '../prose.css'

/*
 * The colophon: the fonts, the libraries and their licences (read from `package.json` and each
 * installed package), the sound, the one analytics sentence, and how to cite. A public site page
 * whatever the Lab's switch says. Prose in `content/pages/colophon.md`, credits in
 * `content/pages/credits.json`, labels in `content/data/lab.json` → `copy.colophon*`.
 */

const head = pageHead('colophon', getLab().copy)

export const metadata: Metadata = pageMeta({
  path: head.path,
  title: 'Colophon & Engineering Credits — Tushar Singh',
  description:
    'Typography, open-source stack, build credits, analytics policy, and citation guide for Tushar Singh portfolio, crafted with Next.js and Space Grotesk.',
})

export default function ColophonPage() {
  return <ProsePage name="colophon" />
}
