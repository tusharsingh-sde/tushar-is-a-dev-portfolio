export interface AblationRow {
  readonly stage: string
  readonly route: string
  readonly r1: string
  readonly r10: string
  readonly r50: string
  readonly mrr50: string
  readonly highlight?: boolean
}

export const ASE_CASE_STUDY = {
  slug: 'ase-antriksha',
  liveDemoUrl: 'https://ase-antrikhsa-search-engine.vercel.app',
  sourceCodeUrl: 'https://github.com/tusharsingh-sde/ASE-Antrikhsa-Search-Engine',
  coldStartNote:
    'The Azure Container Apps backend scales to zero when idle, so the first live query may take ~15–25s to warm up.',
  captions: [
    'ASE-1: Orbital Landing (/) — Three.js Earth horizon with custom GLSL shaders, parting cloud layer, and RISAT-style satellite projecting a live SEN12MS SAR/Optical swath.',
    'ASE-2: Image Search (SAR ↔ Optical) — Structural retrieval workspace powered by Symmetric Dual ConvNeXt-Tiny with 1-click unseen validation tiles and 1:1 SAR | Optical split-slider cards.',
    'ASE-3: Text Search (Text → Optical) — Natural-language semantic search powered by frozen RemoteCLIP (ViT-B/32) over 15,999 optical patches with ROI/season/split filtering.',
    'ASE-4: In-App Docs & Benchmarks — Scene-disjoint validation metrics, cross-modal ablation results (Zero-shot vs. Step 2A/2B/2C), and training details.',
    'ASE-5: Vector Index & Latency Telemetry — Live /api/stats and /api/health diagnostics showing corpus distribution, FAISS IndexFlatIP vector counts, and CPU latency breakdown.',
  ] as const,
  overview: {
    heading: 'Overview & Corpus',
    lead: 'Full-stack geospatial retrieval engine built on 15,999 paired SAR and Optical patches from SEN12MS (31,998 images, 47,997 indexed 512-D L2-normalized vectors).',
    points: [
      'Uses two independent FAISS IndexFlatIP vector spaces instead of forcing one shared embedding to solve both semantic captioning and cross-sensor geometry.',
      'Text → Optical space: Frozen RemoteCLIP ViT-B/32 indexing 15,999 optical satellite vectors for open-vocabulary natural-language search.',
      'SAR ↔ Optical space: Custom Symmetric Dual ConvNeXt-Tiny trained with InfoNCE indexing all 31,998 structural SAR and Optical vectors.',
    ],
  },
  dualSpace: {
    heading: 'Why Dual-Space (The Core ML Story)',
    points: [
      'Zero-shot RemoteCLIP scored just 0.09% R@1 on unseen SAR → Optical pairs — wrong top-1 matches averaged higher cosine similarity (0.697) than true pairs (0.583).',
      'Training a ConvNeXt-Tiny SAR encoder against frozen RemoteCLIP optical vectors improved R@1 ~18× (to 1.61%), then plateaued from optical target collapse inside ViT-B/32’s coarse 32×32 patch grid.',
      'Separating semantic text search and pixel-aligned structural matching into independent vector spaces removed both bottlenecks.',
    ],
  },
  evaluation: {
    heading: 'Scene-Disjoint Evaluation & Ablation',
    splitSummary:
      'Leakage-free split across 30 geographical scenes: 26 train scenes (12,641 pairs / 79%) and 4 unseen validation scenes (3,358 pairs / 21%).',
    candidNote:
      'Exact-pair R@k is strict: neighbouring tiles from the same scene count as misses. ASE-02 is framed as a candidate-retrieval and exploration engine rather than a pinpoint geo-localization oracle.',
    rows: [
      {
        stage: 'Zero-shot RemoteCLIP',
        route: 'SAR → OPT',
        r1: '0.09%',
        r10: '0.74%',
        r50: '3.48%',
        mrr50: '0.0038',
      },
      {
        stage: '2A · Frozen-space MLP adapter',
        route: 'SAR → OPT',
        r1: '0.54%',
        r10: '3.93%',
        r50: '11.88%',
        mrr50: '0.0171',
      },
      {
        stage: '2B · ConvNeXt-Tiny → frozen CLIP',
        route: 'SAR → OPT',
        r1: '1.61%',
        r10: '5.78%',
        r50: '16.50%',
        mrr50: '0.0316',
      },
      {
        stage: '2C · Symmetric Dual ConvNeXt-Tiny (~24× R@1)',
        route: 'SAR → OPT',
        r1: '2.14%',
        r10: '11.35%',
        r50: '25.49%',
        mrr50: '0.0505',
        highlight: true,
      },
      {
        stage: '2C · Symmetric Dual ConvNeXt-Tiny',
        route: 'OPT → SAR',
        r1: '2.17%',
        r10: '10.51%',
        r50: '25.49%',
        mrr50: '0.0490',
        highlight: true,
      },
    ] as readonly AblationRow[],
  },
  engineering: {
    heading: 'Backend Engineering, Security & Deployment',
    points: [
      'Single-copy FAISS IndexFlatIP with IDSelectorArray metadata filtering so filtered queries preserve exact ground-truth rank parity without duplicating indexes in RAM.',
      'Measured resource wins: RSS cut by 98.7 MB (down to 1590.9 MB), cold engine boot 2.67× faster (6.11s → 2.29s), and cached 1-click sample search at 3.68 ms local / ~10 ms on Azure Container Apps CPU.',
      'Docker image shrunk by 900 MB (2.15 GB → 1.25 GB) using CPU-only PyTorch wheels and offloading the 3.03 GB gallery (31,998 immutable PNGs) to Azure Blob Storage.',
      'Security & verification: weights_only=True checkpoint loading, 5 MB upload cap + 16M pixel bomb guard, asyncio.Semaphore(2) inference bound, proxy-aware slowapi rate limiting, non-root container user, 21/21 Pytest passing, 0 Bandit Medium/High, 0 Ruff errors, and 0 pip-audit vulnerabilities.',
      '3-tier deployment: React 18 + TypeScript + Three.js frontend on Vercel, FastAPI inference container (ghcr.io/tusharsingh-sde/ase-backend:v1, 2 vCPU / 4 GiB, scale-to-zero) on Azure Container Apps (centralindia), and 31,998 PNGs on Azure Blob Storage.',
    ],
  },
  limitations: {
    heading: 'Known Limitations',
    points: [
      'Modest absolute exact-pair R@1 (2.14% SAR → OPT, 2.17% OPT → SAR) because visually similar terrain tiles within the same orbital scene share structural patterns.',
      'Validation metrics rest on a 4-scene unseen set covering 2 ROI/season groups.',
      'Natural-language Text → Optical retrieval is not quantitatively benchmarked because SEN12MS ships without paired text captions.',
      'Scale-to-zero Azure Container Apps hosting introduces a ~15–25s cold start on the first request after idle periods.',
    ],
  },
} as const
