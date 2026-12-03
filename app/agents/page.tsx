import type { Metadata } from 'next'

import { ProsePage } from '@/components/site/prose-page'
import { getLab } from '@/lib/lab/content'
import { pageHead } from '@/lib/lab/pages'
import { pageMeta } from '@/lib/seo/meta'

import '../site.css'
import '../prose.css'

/*
 * For AI agents: where every page's plain-text version is, how to fetch one, and how to use and
 * cite what is read. A public site page whatever the Lab's switch says. Prose in
 * `content/pages/agents.md`, labels in `content/data/lab.json` → `copy.agents*`.
 */

const head = pageHead('agents', getLab().copy)

export const metadata: Metadata = pageMeta({
  path: head.path,
  title: 'For AI Agents, llms.txt & Markdown API — Tushar Singh',
  description:
    'Machine-readable index for Tushar Singh portfolio: llms.txt, llms-full.txt, RSS feed.xml, and plain Markdown (.md) mirrors of every engineering case study.',
})

export default function AgentsPage() {
  return <ProsePage name="agents" />
}
