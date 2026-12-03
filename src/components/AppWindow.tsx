import { LogoMark } from './LogoMark';
import { cx } from './ui';
import { lang } from '../content';

/** Desktop window frame around a real app screenshot (responsive WebP via srcset). */
export function AppWindow({ image, alt, className, priority = false }: { image: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <figure className={cx('overflow-hidden rounded-[14px] border border-line-strong bg-[#05070d] shadow-[0_40px_120px_-40px_rgb(0_0_0/0.9),0_0_0_1px_rgb(0_0_0/0.4)]', className)}>
      <div className="flex h-8 items-center justify-between border-b border-white/[0.06] bg-[#05070d] pl-3.5 sm:h-9" aria-hidden="true">
        <span className="flex items-center gap-2 text-[11px] font-medium tracking-wide text-faint">
          <LogoMark size={10} /> AIMZU
        </span>
        <span className="flex h-full text-faint">
          {/* Windows caption buttons */}
          <span className="grid w-10 place-items-center">
            <span className="h-px w-2.5 bg-current" />
          </span>
          <span className="grid w-10 place-items-center">
            <span className="h-2.5 w-2.5 border border-current" />
          </span>
          <span className="grid w-10 place-items-center text-[13px] leading-none">✕</span>
        </span>
      </div>
      <img
        src={`${import.meta.env.BASE_URL}screens/${lang}/${image}-1600.webp`}
        srcSet={`${import.meta.env.BASE_URL}screens/${lang}/${image}-960.webp 960w, ${import.meta.env.BASE_URL}screens/${lang}/${image}-1600.webp 1600w`}
        sizes="(min-width: 1200px) 1100px, 100vw"
        width={1600}
        height={1000}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        className="block h-auto w-full"
      />
    </figure>
  );
}
