import { ASE_CASE_STUDY } from './ase-case-study'

export interface WorkExtra {
  readonly captions?: readonly string[]
  readonly runtimeNote?: string
}

export const WORK_EXTRAS: Readonly<Record<string, WorkExtra>> = {
  [ASE_CASE_STUDY.slug]: {
    captions: ASE_CASE_STUDY.captions,
    runtimeNote: ASE_CASE_STUDY.coldStartNote,
  },
  jurixai: {
    runtimeNote:
      'Hosted scale-to-zero on Azure Container Apps (first request after idle may take a few seconds to warm up; public demo shares a 250 req/day budget).',
    captions: [
      'Landing & Query Workspace — Dark-mode interface with statute coverage badges (BNS, BNSS, IPC), staged multi-file composer, voice input, quick-start prompts, and Private Session toggle.',
      'Statute-Grounded Legal RAG — Bilingual English/Hinglish Q&A resolving a police FIR jurisdiction refusal with Zero FIR rights under BNSS (vs. CrPC), helplines (1930, 112), and structured next steps.',
      'Streaming PDF & OCR Review — End-to-end notice ingestion extracting parties, disputed amount (₹66,400), contractual deadlines, and applicable Indian Contract Act / BNS grounding for multi-turn follow-ups.',
    ],
  },
}
