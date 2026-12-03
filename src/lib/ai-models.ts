// Local AI models and the hardware recommendation – a copy of the logic in the desktop app
// (VALZU/src/shared/local-ai.ts: LLM_MODELS, modelFit, recommend). Keep both in sync when models change.
// The website only estimates: after installation AIMZU measures the real VRAM/RAM and recommends again.

export type ModelId = 'small' | 'medium' | 'large';
export type Fit = 'gpu' | 'partial' | 'cpu' | 'no';

export interface AiModel {
  id: ModelId;
  name: string;
  params: string;
  /** MoE: aktive Parameter pro Token (Text kommt übersetzt aus dem Content) */
  activeParams?: string;
  /** download size in bytes */
  sizeBytes: number;
  /** extra memory for context/buffers (GiB) */
  overheadGiB: number;
  moe: boolean;
  license: string;
}

export const MODELS: AiModel[] = [
  { id: 'small', name: 'Qwen3.5 4B', params: '4B', sizeBytes: 3_032_091_584, overheadGiB: 1.0, moe: false, license: 'Apache 2.0' },
  { id: 'medium', name: 'Qwen3.5 9B', params: '9B', sizeBytes: 5_680_522_464, overheadGiB: 1.2, moe: false, license: 'Apache 2.0' },
  { id: 'large', name: 'Qwen3.6 35B-A3B', params: '35B MoE', activeParams: '3B', sizeBytes: 20_542_732_576, overheadGiB: 2.0, moe: true, license: 'Apache 2.0' }
];

export const RUNTIME = { name: 'llama.cpp', version: 'v1.1.0', license: 'MIT' };

const GiB = 1024 ** 3;
export const gib = (bytes: number) => bytes / GiB;

/** vramGiB = 0 → no usable graphics card (integrated GPUs below 3 GB are treated like none) */
export function modelFit(m: AiModel, vramGiB: number, ramGiB: number): Fit {
  const need = gib(m.sizeBytes) + m.overheadGiB;
  const gpu = vramGiB >= 3;
  const vram = gpu ? vramGiB - 1 : 0;
  const ram = ramGiB - 4;
  if (gpu && vram >= need) return 'gpu';
  if (gpu && vram + ram >= need && (m.moe || vram >= need * 0.5)) return 'partial';
  if (ram >= need) return 'cpu';
  return 'no';
}

export function recommend(vramGiB: number, ramGiB: number): { model: ModelId; device: 'gpu' | 'cpu'; fits: Record<ModelId, Fit> } {
  const fits = Object.fromEntries(MODELS.map((m) => [m.id, modelFit(m, vramGiB, ramGiB)])) as Record<ModelId, Fit>;
  const gpu = vramGiB >= 3;
  if (gpu) {
    if (fits.large === 'gpu' || (fits.large === 'partial' && ramGiB >= 31 && vramGiB >= 12)) return { model: 'large', device: 'gpu', fits };
    if (fits.medium === 'gpu') return { model: 'medium', device: 'gpu', fits };
    if (fits.small === 'gpu' || fits.small === 'partial') return { model: 'small', device: 'gpu', fits };
  }
  return { model: 'small', device: 'cpu', fits };
}

// ───────────────────────── Graphics card detection (in the browser, nothing is sent) ─────────────────────────

/** Typical VRAM of common desktop and laptop GPUs (GB). Ambiguous models use the smaller variant. */
const GPU_VRAM: [RegExp, number][] = [
  // NVIDIA laptop GPUs first (same names with "Laptop")
  [/rtx\s*5090.*laptop/i, 24], [/rtx\s*5080.*laptop/i, 16], [/rtx\s*5070\s*ti.*laptop/i, 12], [/rtx\s*5070.*laptop/i, 8], [/rtx\s*50[56]0.*laptop/i, 8],
  [/rtx\s*4090.*laptop/i, 16], [/rtx\s*4080.*laptop/i, 12], [/rtx\s*40[5-7]0.*laptop/i, 8], [/rtx\s*3080\s*ti.*laptop/i, 16], [/rtx\s*3080.*laptop/i, 8],
  [/rtx\s*3070.*laptop/i, 8], [/rtx\s*3060.*laptop/i, 6], [/rtx\s*3050.*laptop/i, 4], [/rtx\s*20[6-8]0.*(laptop|max-q|mobile)/i, 6],
  // NVIDIA desktop
  [/rtx\s*5090/i, 32], [/rtx\s*5080/i, 16], [/rtx\s*5070\s*ti/i, 16], [/rtx\s*5070/i, 12], [/rtx\s*5060\s*ti/i, 8], [/rtx\s*5060/i, 8], [/rtx\s*5050/i, 8],
  [/rtx\s*4090/i, 24], [/rtx\s*4080/i, 16], [/rtx\s*4070\s*ti\s*super/i, 16], [/rtx\s*4070/i, 12], [/rtx\s*4060\s*ti/i, 8], [/rtx\s*4060/i, 8],
  [/rtx\s*3090/i, 24], [/rtx\s*3080\s*ti/i, 12], [/rtx\s*3080/i, 10], [/rtx\s*3070/i, 8], [/rtx\s*3060\s*ti/i, 8], [/rtx\s*3060/i, 12], [/rtx\s*3050/i, 8],
  [/rtx\s*2080\s*ti/i, 11], [/rtx\s*20[78]0/i, 8], [/rtx\s*2060\s*super/i, 8], [/rtx\s*2060/i, 6],
  [/gtx\s*1650/i, 4], [/gtx\s*1660/i, 6], [/gtx\s*1080\s*ti/i, 11], [/gtx\s*10[78]0/i, 8], [/gtx\s*1060/i, 6], [/gtx\s*1050/i, 2],
  // AMD
  [/rx\s*9070/i, 16], [/rx\s*9060\s*xt/i, 8], [/rx\s*7900\s*xtx/i, 24], [/rx\s*7900\s*xt\b/i, 20], [/rx\s*7900/i, 16], [/rx\s*7800/i, 16], [/rx\s*7700/i, 12],
  [/rx\s*7600\s*xt/i, 16], [/rx\s*7600/i, 8], [/rx\s*69[05]0|rx\s*6800/i, 16], [/rx\s*67[05]0\s*xt/i, 12], [/rx\s*6700/i, 10], [/rx\s*66[05]0/i, 8], [/rx\s*6500/i, 4],
  [/rx\s*5700/i, 8], [/rx\s*5600/i, 6], [/rx\s*5500/i, 4], [/rx\s*580|rx\s*590/i, 8],
  // Intel Arc
  [/arc.*b580/i, 12], [/arc.*b570/i, 10], [/arc.*a770/i, 8], [/arc.*a750/i, 8], [/arc.*a580/i, 8], [/arc.*a380/i, 6]
];

export interface DetectedGpu {
  /** cleaned renderer name, e.g. "NVIDIA GeForce RTX 4060" */
  name: string;
  /** typical VRAM in GB, null = unknown or integrated */
  vramGb: number | null;
  integrated: boolean;
}

/** Reads the graphics card name the browser reports via WebGL. Stays in the browser. Returns null if hidden. */
export function detectGpu(): DetectedGpu | null {
  try {
    const canvas = document.createElement('canvas');
    const gl = (canvas.getContext('webgl2') ?? canvas.getContext('webgl')) as WebGLRenderingContext | null;
    if (!gl) return null;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const raw = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return parseRenderer(raw);
  } catch {
    return null;
  }
}

export function parseRenderer(raw: string): DetectedGpu | null {
  if (!raw || /^(webkit webgl|mozilla|generic renderer)$/i.test(raw.trim())) return null;
  // "ANGLE (NVIDIA, NVIDIA GeForce RTX 4060 (0x00002882) Direct3D11 vs_5_0 ps_5_0, D3D11)" → "NVIDIA GeForce RTX 4060"
  const angle = /^ANGLE \((?:[^,]+),\s*([^,]+?)(?:\s*\(0x[0-9a-f]+\))?(?:\s+Direct3D.*|\s+OpenGL.*|\s+Vulkan.*)?(?:,.*)?\)$/i.exec(raw);
  const name = (angle ? angle[1] : raw).replace(/\s+/g, ' ').trim();
  if (/swiftshader|llvmpipe|microsoft basic|software/i.test(name)) return null;
  const integrated = /intel\(r\)\s*(uhd|iris|hd)|radeon\(tm\)\s*graphics|radeon graphics|vega \d+ graphics|apple m\d/i.test(name) && !/arc/i.test(name);
  const hit = GPU_VRAM.find(([re]) => re.test(name));
  return { name, vramGb: integrated ? null : hit ? hit[1] : null, integrated };
}
