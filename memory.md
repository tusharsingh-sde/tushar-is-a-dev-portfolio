# Portfolio Context & Memory — Tushar Singh

> **Purpose:** Source-of-truth dossier for Tushar Singh's portfolio. Extracted from previous portfolio screenshots and official project READMEs, tailored to the data schemas and architectural invariants of `portfolio-canvas`.
> **Last Updated:** 2026-11-30

---

## 1. Profile & Identity (`content/data/profile.json`)

| Field | Value | Notes / Target Schema |
|---|---|---|
| **Name** | `Tushar Singh` | `profile.name` |
| **Initials** | `TS` | `profile.initials` (Used in hero badge, favicon fallbacks) |
| **Role Prefix** | `CS Undergrad ·` | `profile.role.prefix` |
| **Role Emphasis** | `AI/ML & Backend Engineer` | `profile.role.emphasis` (High-contrast hero accent) |
| **Location** | `Meerut / Delhi-NCR, India` | `profile.location` |
| **Availability** | `Open to OSS · Collabs · Hackathons · Roles` | `profile.availability` |
| **Email** | `tusharsingh.sde@gmail.com` | `profile.email` |
| **Phone** | `+91 7017610565` | Direct contact reference |
| **GitHub** | `https://github.com/tusharsingh-sde` | `profile.links[]` |
| **LinkedIn** | `https://linkedin.com/in/tushar-singh-5037273b4` | `profile.links[]` |
| **Portrait Path** | `/pfp/main.jpeg` (To be uploaded by user) | `profile.portrait` |
| **Résumé Path** | `/tushar-singh-resume.pdf` (Active in `public/tushar-singh-resume.pdf`) | `profile.resumePdf` |
| **Hero Bio / Intro** | "CS undergrad, Agentic AI enthusiast, and open-source contributor who builds to solve real problems. I ship backend systems and live AI apps, and I rarely sit out a hackathon. Got an open-source repo, a wild build idea, or a team that needs a builder? You're one message away." | `profile.intro` |
| **About Bio / Persona** | "I'm a 3rd-year CS student who spent over a year freelancing in design before going all-in on AI/ML, backend engineering, and open source in Feb 2026. I care about code that survives real traffic and interfaces people actually enjoy using. Always down to contribute to your repo, or welcome your PRs on mine." | `site.json` / About card |
| **Headline Numbers** | - `7 / 8`: National Hackathons Finalist<br>- `518+`: Automated Tests (Pytest, Vitest, Strict Mypy)<br>- `5`: Live Production Apps (Vercel, Azure ACA)<br>- `{"derived": "wins"}`: Counts awards automatically from `experience.json` (7 finalist awards) | `profile.headlineNumbers` |

---

## 2. Comprehensive Projects Catalog (`content/data/projects.json`)

### Flagship Systems (Featured on Front Page & Desktop Dock)

#### 1. SavageOps
- **Slug:** `savageops`
- **Title:** `SavageOps`
- **Tagline:** `01 // AI SRE & MULTI-AGENT DEVOPS` | `4-Agent SRE · 122+ Tests`
- **Repo:** `https://github.com/tusharsingh-sde/SavageOps`
- **Live / Demo:** `Docker & CLI` (`savageops doctor`, `savageops models`)
- **One-liner:** Multi-agent AI DevOps & SRE incident auto-remediation platform that triages Grafana/Loki alerts, conducts root-cause analysis, roasts offending code, and opens reviewed PRs with self-healing CI.
- **Detailed Write-up:**
  On-call incident automation system built with LangGraph. When Grafana fires a webhook, Sentinel verifies SHA-256 signatures, debounces alerts, and coordinates a 4-agent remediation pipeline:
  1. *Triage Agent (Temp 0):* Log parsing, P1-P4 severity assignment, smart path extraction, LogQL injection sanitization.
  2. *Analyst Agent (Temp 0):* Root-cause analysis, git blame tracing, invariant-checked fix proposals.
  3. *Spokesperson Agent (Temp 0.7):* Savage incident summary and cloud burn-rate estimation for human approval (Gate 1).
  4. *Fixer Agent (Temp 0):* AST parsing, Ruff linting, Git branch creation, and a self-healing CI retry loop upon test failure.
- **Key Metrics:**
  - `122+ Tests` (20 Pytest modules)
  - `4 Agents / 2 Human Gates`
  - `3 LLM Failover Providers` (Gemini, Groq, OpenRouter)
- **Screenshots:** `/work/savageops-1.jpeg`, `/work/savageops-2.jpeg`, `/work/savageops-3.jpeg`, `/work/savageops-4.jpeg`
- **Tech Stack:** `Python`, `FastAPI`, `LangGraph`, `Supabase`, `Grafana`, `Loki`, `Prometheus`, `Docker`

#### 2. JurixAI
- **Slug:** `jurixai`
- **Title:** `JurixAI`
- **Tagline:** `02 // PRODUCTION LEGAL RAG` | `Live Production · 19 Statutes`
- **Repo:** `https://github.com/tusharsingh-sde/JurixAI`
- **Live Demo:** `https://jurix-ai.vercel.app`
- **Container Registry:** `ghcr.io/tusharsingh-sde/jurixai-backend`
- **One-liner:** Statute-grounded Indian legal intelligence assistant covering 19 bare acts with English/Hindi OCR document review, trilingual conversational outputs, and OAuth2 PKCE auth.
- **Detailed Write-up:**
  Production-deployed legal assistant grounded in 6,994 ChromaDB vector chunks (384-dim `all-MiniLM-L6-v2`) across 19 Indian statutes (BNS 2023, BNSS 2023, BSA 2023, Constitution, NI Act, IT Act, etc.). Features:
  - OCR document analysis via `pytesseract` for scanned FIRs, summons, and agreements in English and Hindi.
  - Trilingual conversational generation (English, Hindi Devanagari, and Hinglish).
  - Smart small-talk RAG bypass to optimize token consumption.
  - Multi-layer production protection: daily global quota kill-switch, per-IP rate limits, magic-byte upload validation, and decompression bomb protection.
- **Key Metrics:**
  - `6,994 Chunks / Vectors`
  - `19 Indian Statutes Indexed`
  - `37 Automated Tests`
- **Screenshots:** `/work/jurixai-1.png`, `/work/jurixai-2.png`, `/work/jurixai-3.png`
- **Tech Stack:** `FastAPI`, `ChromaDB`, `LangChain`, `Gemini API`, `React 19`, `Tesseract OCR`, `Supabase`, `Azure ACA`, `Vercel`

#### 3. RoadGuard AI
- **Slug:** `roadguard-ai`
- **Title:** `RoadGuard AI`
- **Tagline:** `03 // REAL-TIME COMPUTER VISION` | `SIH 2026 Finalist · Live`
- **Repo:** `https://github.com/tusharsingh-sde/RoadGuardAI`
- **Live Demo:** `https://road-guard-ai-lake.vercel.app`
- **Container Registry:** `ghcr.io/tusharsingh-sde/roadguard-backend:v2`
- **One-liner:** Real-time pothole detection, severity classification, and automated maintenance reporting engineered for sub-second live inference on scale-to-zero serverless CPU.
- **Detailed Write-up:**
  Real-time road safety computer vision pipeline pairing custom-trained YOLOv11 and ByteTrack over FastAPI WebSockets and Next.js. Solves MJPEG buffer bloat and lag accumulation via:
  - `ZeroBufferFrameGrabber` daemon reader thread continuously draining stale frames via OpenCV low-delay FFmpeg flags.
  - Decoupled asynchronous inference worker processing downscaled frames at `imgsz=416`.
  - Sub-second live WebSocket streaming (`~15 FPS`) with normalized coordinates.
  - Automated PDF maintenance report generation dispatched via Gmail SMTP upon inspection completion.
- **Key Metrics:**
  - `< 1s Live CPU Latency`
  - `~15 FPS WebSocket Stream`
  - `Scale-to-Zero Cloud Footprint`
  - `Smart India Hackathon 2026 Finalist`
- **Tech Stack:** `YOLOv11`, `ByteTrack`, `FastAPI`, `WebSockets`, `Next.js`, `TypeScript`, `Supabase`, `Azure ACA`

#### 4. TARS
- **Slug:** `tars`
- **Title:** `TARS`
- **Tagline:** `04 // VOICE-FIRST AGENTIC ERP` | `191 Tests · mypy --strict`
- **Repo:** `https://github.com/tusharsingh-sde` (Built for Google Gemini Hackathon)
- **One-liner:** Voice-first multilingual order capture agent for FMCG field sales built on Gemini Live bidirectional PCM audio with a deterministic rules firewall.
- **Detailed Write-up:**
  Designed for India's 12M+ kirana retail outlets. Field sales reps capture orders by speaking in natural code-switched Hinglish, Tanglish, or Marathi into their browser.
  - *LLM as Untrusted Intent Parser:* Gemini Live (`gemini-3.8-live`) operates purely as an intent parser; mutations are strictly executed through a deterministic rules firewall (`repo.py`).
  - *Integer Paise Math:* Exact integer paise arithmetic across all pricing, discounts, and credit limits.
  - *Spoken Confirmation Gate:* Orders only reach `COMMITTED` after a verified spoken read-back ("haan" / "confirm").
  - *Phonetic Catalog Disambiguation:* RapidFuzz `token_set_ratio` with winner-gap confidence scoring for FMCG brand matching.
- **Key Metrics:**
  - `191 Tests` (184 Backend + 7 Frontend Vitest)
  - `31 Files Strict Mypy`
  - `~385ms End-to-End Latency`
- **Tech Stack:** `Gemini Live`, `FastAPI`, `WebSockets`, `SSE`, `SQLAlchemy 2.0`, `RapidFuzz`, `React 19`, `PWA`

---

### Systems Archive (Scrapbook & Specialized Builds)

#### 5. CloudMask AI
- **Slug:** `cloudmask-ai`
- **Title:** `CloudMask AI`
- **Tagline:** `05 // GEOSPATIAL DEEP LEARNING` | `Live · 0.38% Snow FP`
- **Repo:** `https://github.com/tusharsingh-sde/CloudMask-AI`
- **Live Demo:** `https://cloud-mask-ai.vercel.app`
- **Container Registry:** `ghcr.io/tusharsingh-sde/cloudmask-backend`
- **One-liner:** Real-time 4-band Landsat 8 multispectral cloud segmentation workbench powered by a PyTorch U-Net and served through an in-memory FastAPI engine and Three.js UI.
- **Detailed Write-up:**
  Solves cloud-vs-snow confusion in satellite earth observation by ingesting 4 synchronized 16-bit Landsat 8 OLI spectral bands (B04 Red, B03 Green, B02 Blue, and B05 Near-Infrared). Features an interactive curtain slider, single view, 2x2 quad grid, zero-disk in-memory tensor processing, and scale-to-zero Azure Container Apps hosting.
- **Key Metric:** `0.38% Snow False-Positive Rate (NIR)`
- **Tech Stack:** `PyTorch`, `U-Net`, `FastAPI`, `React`, `Three.js`, `Docker`, `Nginx`, `Azure ACA`, `Vercel`

#### 6. WasteVisor
- **Slug:** `wastevisor`
- **Title:** `WasteVisor`
- **Tagline:** `06 // FULL-STACK AI PWA` | `Live · 109 Tests + Evals`
- **Repo:** `https://github.com/tusharsingh-sde/WasteVisor`
- **Live Demo:** `https://wastevisor.vercel.app`
- **One-liner:** Guest-first installable AI household waste advisor combining Gemini Vision, deterministic YAML ranking, and stateless Neon Better Auth (EdDSA/JWKS).
- **Detailed Write-up:**
  Solves unverified AI hallucinations in recycling. Vision models identify item condition, versioned YAML datasets rank reuse/repair/resale/compost actions deterministically, and Groq LLMs generate customized step-by-step execution kits. Features atomic guest-session claiming to merge historical scans upon login.
- **Key Metric:** `109 Automated Tests + Custom Evals Harness`
- **Tech Stack:** `Next.js`, `TypeScript`, `FastAPI`, `Gemini Vision`, `Groq API`, `Neon PostgreSQL`, `Better Auth`, `Tailwind v4`, `Azure ACA`

#### 7. HazardLens
- **Slug:** `hazardlens`
- **Title:** `HazardLens`
- **Tagline:** `07 // EDGE COMPUTER VISION NVR` | `Microsoft BWB Finalist · Live`
- **Repo:** `https://github.com/tusharsingh-sde/HazardLens`
- **Live Demo:** `https://hazardlens.agreeablesky-0ffa5750.centralindia.azurecontainerapps.io`
- **One-liner:** Enterprise NVR console running dual YOLOv8 models for fire/smoke and crowd surge detection with native decoupled MJPEG streaming and Hindi voice alerts.
- **Detailed Write-up:**
  Enterprise surveillance console connecting live IP cameras via Cloudflare tunnels. Decouples live video streaming (`ThreadingHTTPServer` on port 8502) from Streamlit's rerun loop via a single-port Nginx reverse proxy. Delivers real-time Hindi neural voice alerts via Edge-TTS and email dispatch via Resend.
- **Key Metric:** `Microsoft BWB Finalist · 12-15 FPS Native MJPEG Stream`
- **Tech Stack:** `YOLOv8`, `OpenCV`, `Streamlit`, `Nginx`, `Edge-TTS`, `Resend`, `Docker`, `Azure ACA`, `Pytest`

#### 8. Antriksha Search Engine (ASE)
- **Slug:** `ase-antriksha`
- **Title:** `Antriksha Search Engine (ASE)`
- **Tagline:** `08 // GEOSPATIAL VECTOR SEARCH` | `ISRO BAH 2026 - Round 1`
- **Repo:** `https://github.com/tusharsingh-sde/ASE-Antrikhsa-Search-Engine`
- **One-liner:** Cross-modal satellite image retrieval engine indexing 16,000+ SAR and Optical tiles into a shared 512-D RemoteCLIP embedding space with bifurcated FAISS routing.
- **Detailed Write-up:**
  Built for ISRO's Bharatiya Antariksh Hackathon. Encodes natural language text queries and satellite imagery into a shared 512-dimensional vector space using RemoteCLIP (ViT-B/32). Employs a bifurcated routing layer with dedicated FAISS IndexFlatL2 indexes for SAR and Optical imagery to achieve true cross-modal retrieval without modality collapse.
- **Key Metric:** `ISRO BAH 2026 (Round 1) · 16,000+ Satellite Images Indexed (<100ms latency)`
- **Tech Stack:** `RemoteCLIP`, `OpenAI CLIP`, `FAISS`, `PyTorch`, `Streamlit`, `NumPy`, `Pandas`, `Pillow`

---

## 3. Experience & Honors (`content/data/experience.json`)

### Work History
1. **Full-Time AI/ML, Backend & Open Source** (Feb 2026 – Present)
   - *Company / Arena:* Projects · GitHub OSS · National Hackathons
   - *Highlights:* Shipped 5 live cloud production AI applications, authored 518+ automated tests across repositories, and designed agentic systems with LangGraph, Gemini Live, and FastAPI.
2. **Freelance Graphic Designer** (Dec 2024 – Feb 2026)
   - *Company / Arena:* Witty Mavericks & Agency Clients
   - *Highlights:* Executed client campaigns and high-turnaround design assets. Cultivated sharp visual standards, layout balance, and intolerance for sloppy UX.

### Education
- **B.Tech / B.E. in Computer Science & Engineering (3rd Year)** (2023 – Present)
  - Meerut / Delhi-NCR, India

### Hackathon & Competition Awards (Drives `derived: "wins"`)
1. **Smart India Hackathon 2026** — *Finalist* (MoE / AICTE — RoadGuard AI)
2. **Smart India Hackathon 2025** — *Finalist* (MoE / AICTE)
3. **Build With Bharat 1.0** — *Finalist* (Microsoft — HazardLens)
4. **HackSynergy** — *Finalist* (National Hackathon)
5. **Bharat Expo 2026** — *Finalist* (National Tech Expo)
6. **LITHOS** — *Finalist* (National Hackathon)
7. **DevGathering** — *Finalist* (Developer Community)
8. **Bharatiya Antariksh Hackathon 2026** — *Milestone: Round 1 Completed* (ISRO — Antriksha Search Engine)

---

## 4. Skills & Tech Stack (`content/data/stack.json`)

| Module | Category | Technologies |
|---|---|---|
| **MOD 01** | **AI, RAG & Computer Vision** | PyTorch, LangGraph, LangChain, Gemini Live / API, Groq API, YOLOv8, YOLOv11, ByteTrack, U-Net, RemoteCLIP, FAISS, ChromaDB, OpenCV, Tesseract OCR, Edge-TTS |
| **MOD 02** | **Backend & Real-Time APIs** | Python, TypeScript, Java, FastAPI, Next.js (App Router), React 19, WebSockets, SSE, Pydantic v2, SQLAlchemy 2.0, Pytest, Vitest, Mypy (Strict) |
| **MOD 03** | **Vector Stores, Data & Cloud Infra** | Docker, Azure Container Apps, Google Cloud Run, Vercel, Nginx, GHCR, GitHub Actions, PostgreSQL, Supabase, Neon PostgreSQL (JWKS / Better Auth), Grafana & Loki, Prometheus |

---

## 5. Visual Identity, Layout & Terminal Customization

- **Site Title:** `Tushar Singh — Portfolio & Infinite Canvas`
- **Terminal Config (`content/eggs.ts`):**
  - `whoami`: `tushar singh`
  - Boot prompt: `tushar-sde 1.0 — type 'help' for commands`
- **Portfolio Repository:** `https://github.com/tusharsingh-sde/tushar-is-a-dev-portfolio` (branch: `main`)
- **Default Theme Preference:** Warm off-white / Neobrutalist (`cream` or `paper` / `matcha` accent)
- **Front Page Headlines (`content/data/site.json`):**
  - Hero Display: `TUSHAR SINGH`
  - Hero Role: `CS Undergrad · AI/ML & Backend Engineer`
  - Work Section Eyebrow: `Selected work`
  - Work Section Title: `Four things worth opening`
  - Work Section Lede: `Each of these has a full write-up — highlights, stack, screenshots and links.`
  - Featured Projects (Top 4): `SavageOps` (`savageops`), `JurixAI` (`jurixai`), `RoadGuard AI` (`roadguard-ai`), `TARS` (`tars`)
  - Extended Projects (Revealed under "See more of my built stuff"): `CloudMask AI`, `WasteVisor`, `HazardLens`, `Antriksha Search Engine`
  - Credentials Section: `Education & awards` (2-column layout: Education and Awards, Writing column removed)
  - Contact Section: `Let's build something real.`
