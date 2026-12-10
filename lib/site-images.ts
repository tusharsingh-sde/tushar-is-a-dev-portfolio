export interface ImageDims {
  readonly width: number
  readonly height: number
}

/** Intrinsic pixel dimensions for static `.webp` assets under `public/`. */
export const IMAGE_DIMS: Readonly<Record<string, ImageDims>> = {
  '/pfp/main.webp': { width: 800, height: 1066 },
  '/logos/openai.webp': { width: 128, height: 128 },
  '/work/savageops-1.webp': { width: 1280, height: 686 },
  '/work/savageops-2.webp': { width: 1280, height: 682 },
  '/work/savageops-3.webp': { width: 1280, height: 685 },
  '/work/savageops-4.webp': { width: 1280, height: 684 },
  '/work/jurixai-1.webp': { width: 1280, height: 686 },
  '/work/jurixai-2.webp': { width: 1280, height: 688 },
  '/work/jurixai-3.webp': { width: 1280, height: 679 },
  '/work/roadguard-ai-1.webp': { width: 1280, height: 695 },
  '/work/roadguard-ai-2.webp': { width: 1280, height: 696 },
  '/work/roadguard-ai-3.webp': { width: 1280, height: 738 },
  '/work/roadguard-ai-4.webp': { width: 1280, height: 731 },
  '/work/tars-1.webp': { width: 609, height: 1200 },
  '/work/tars-2.webp': { width: 608, height: 1200 },
  '/work/tars-3.webp': { width: 608, height: 1200 },
  '/work/cloudmask-ai-1.webp': { width: 1280, height: 690 },
  '/work/cloudmask-ai-2.webp': { width: 1280, height: 696 },
  '/work/cloudmask-ai-3.webp': { width: 1280, height: 696 },
  '/work/cloudmask-ai-4.webp': { width: 1280, height: 695 },
  '/work/wastevisor-1.webp': { width: 610, height: 1200 },
  '/work/wastevisor-2.webp': { width: 540, height: 1200 },
  '/work/wastevisor-3.webp': { width: 540, height: 1200 },
  '/work/wastevisor-4.webp': { width: 540, height: 1200 },
  '/work/hazardlens-1.webp': { width: 1280, height: 686 },
  '/work/hazardlens-2.webp': { width: 1280, height: 800 },
  '/work/hazardlens-3.webp': { width: 1280, height: 682 },
  '/work/ase-antriksha-1.webp': { width: 1917, height: 1086 },
  '/work/ase-antriksha-2.webp': { width: 1897, height: 1027 },
  '/work/ase-antriksha-3.webp': { width: 1896, height: 1027 },
  '/work/ase-antriksha-4.webp': { width: 1896, height: 1028 },
  '/work/ase-antriksha-5.webp': { width: 1901, height: 1027 },
}

export function imageDims(src: string, fallback: ImageDims = { width: 1280, height: 720 }): ImageDims {
  return IMAGE_DIMS[src] ?? fallback
}
