import { useId } from 'react';
import { LOGO_HEIGHT, LOGO_POLYGONS, LOGO_WIDTH, polygonToPath } from '../lib/logo';

/** AIMZU monogram – an "A" whose crossbar runs on into a "Z". `size` = height in px. */
export function LogoMark({ size = 24, className }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      width={(size * LOGO_WIDTH) / LOGO_HEIGHT}
      height={size}
      viewBox={`0 0 ${LOGO_WIDTH.toFixed(2)} ${LOGO_HEIGHT}`}
      className={className}
      role="img"
      aria-label="AIMZU"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="0.35">
          <stop offset="0" stopColor="#397BFF" />
          <stop offset="1" stopColor="#55C8FF" />
        </linearGradient>
      </defs>
      {LOGO_POLYGONS.map((p, i) => (
        <path key={i} d={polygonToPath(p)} fill={`url(#${id})`} />
      ))}
    </svg>
  );
}

export function Wordmark({ size = 22 }: { size?: number }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark size={size} />
      <span className="font-display text-[17px] font-bold tracking-[0.28em] text-text">AIMZU</span>
    </span>
  );
}

/** Static hero logo (no WebGL, reduced motion, or while the 3D version loads). */
export function StaticHeroLogo({ height }: { height: number }) {
  return (
    <div className="grid h-full w-full place-items-center" style={{ minHeight: height }}>
      <div style={{ filter: 'drop-shadow(0 0 40px rgb(57 123 255 / 0.45))' }}>
        <LogoMark size={height * 0.5} />
      </div>
    </div>
  );
}
