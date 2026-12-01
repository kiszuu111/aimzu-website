// Copy of src/shared/logo.ts from the AIMZU desktop app – the single source of the monogram geometry.
// Keep both files identical when the logo changes.

// AIMZU-Monogramm: ein "A", dessen Mittelstrich nach rechts weiterläuft und in ein "Z" übergeht.
// Einzige Quelle der Geometrie – genutzt von Sidebar (SVG), 3D-Kugel-Logo (Canvas) und App-Icon (Rasterizer).

export type Pt = [number, number];

interface Stroke {
  pts: Pt[];
  w: number;
  /** Max. Gehrungslänge (× halbe Strichbreite); darüber wird die Ecke abgeflacht */
  miterLimit?: number;
  /** Enden waagrecht abschneiden (für Füße auf der Grundlinie) */
  flatStart?: boolean;
  flatEnd?: boolean;
}

// Entwurfskoordinaten (y nach unten, Grundlinie y = 100)
const STROKES: Stroke[] = [
  // A: linkes Bein → Spitze → rechtes Bein (Spitze leicht abgeflacht)
  { pts: [[0, 100], [40, 8], [80, 100]], w: 20, flatStart: true, flatEnd: true, miterLimit: 2.2 },
  // Mittelstrich des A → läuft rechts hinaus → Diagonale des Z → Fuß des Z
  { pts: [[18, 58], [156, 58], [114, 100], [162, 100]], w: 16, miterLimit: 3.2 }
];

const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];
const mul = (a: Pt, s: number): Pt => [a[0] * s, a[1] * s];
const norm = (a: Pt): Pt => {
  const l = Math.hypot(a[0], a[1]) || 1;
  return [a[0] / l, a[1] / l];
};
const perp = (a: Pt): Pt => [-a[1], a[0]];

/** Schnittpunkt zweier Geraden p + t·d */
function intersect(p1: Pt, d1: Pt, p2: Pt, d2: Pt): Pt | null {
  const den = d1[0] * d2[1] - d1[1] * d2[0];
  if (Math.abs(den) < 1e-9) return null;
  const t = ((p2[0] - p1[0]) * d2[1] - (p2[1] - p1[1]) * d2[0]) / den;
  return add(p1, mul(d1, t));
}

/** Wandelt einen Linienzug mit Gehrung (Miter) in ein geschlossenes Polygon um. */
function strokeToPolygon(s: Stroke): Pt[] {
  const { pts, w } = s;
  const h = w / 2;
  const left: Pt[] = [];
  const right: Pt[] = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const dPrev = i > 0 ? norm(sub(p, pts[i - 1])) : null;
    const dNext = i < pts.length - 1 ? norm(sub(pts[i + 1], p)) : null;
    for (const side of [1, -1] as const) {
      let q: Pt;
      if (dPrev && dNext) {
        const a = add(p, mul(perp(dPrev), h * side));
        const b = add(p, mul(perp(dNext), h * side));
        q = intersect(a, dPrev, b, dNext) ?? a;
        const limit = (s.miterLimit ?? 10) * h;
        const offset = sub(q, p);
        // Nur die Außenecke kappen (sie zeigt entgegen der Knickrichtung dNext − dPrev)
        const isOuter = offset[0] * (dNext[0] - dPrev[0]) + offset[1] * (dNext[1] - dPrev[1]) < 0;
        if (isOuter && Math.hypot(offset[0], offset[1]) > limit) {
          // Gehrung zu lang → Ecke auf Grenzlänge kappen (zwei Punkte statt Spitze)
          const dir = norm(offset);
          const cut = add(p, mul(dir, limit));
          const cd = perp(dir);
          const c1 = intersect(cut, cd, a, dPrev) ?? a;
          const c2 = intersect(cut, cd, b, dNext) ?? b;
          (side === 1 ? left : right).push(c1, c2);
          continue;
        }
      } else {
        const d = (dPrev ?? dNext)!;
        q = add(p, mul(perp(d), h * side));
        const flat = (i === 0 && s.flatStart) || (i === pts.length - 1 && s.flatEnd);
        if (flat) q = intersect(q, d, p, [1, 0]) ?? q; // entlang des Strichs bis zur Waagrechten durch p
      }
      (side === 1 ? left : right).push(q);
    }
  }
  return [...left, ...right.reverse()];
}

const RAW = STROKES.map(strokeToPolygon);

export const LOGO_BOUNDS = (() => {
  const all = RAW.flat();
  const minX = Math.min(...all.map((p) => p[0]));
  const maxX = Math.max(...all.map((p) => p[0]));
  const minY = Math.min(...all.map((p) => p[1]));
  const maxY = Math.max(...all.map((p) => p[1]));
  return { minX, minY, width: maxX - minX, height: maxY - minY };
})();

/** Polygone, verschoben auf (0,0), Höhe = 100. */
export const LOGO_POLYGONS: Pt[][] = RAW.map((poly) => poly.map(([x, y]) => [((x - LOGO_BOUNDS.minX) / LOGO_BOUNDS.height) * 100, ((y - LOGO_BOUNDS.minY) / LOGO_BOUNDS.height) * 100] as Pt));
export const LOGO_WIDTH = (LOGO_BOUNDS.width / LOGO_BOUNDS.height) * 100;
export const LOGO_HEIGHT = 100;

export function polygonToPath(poly: Pt[]): string {
  return `M${poly.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(' L')} Z`;
}

/** Gerade/ungerade-Regel – für den Rasterizer des App-Icons */
export function pointInPolygon(x: number, y: number, poly: Pt[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

export function pointInLogo(x: number, y: number): boolean {
  return LOGO_POLYGONS.some((p) => pointInPolygon(x, y, p));
}
