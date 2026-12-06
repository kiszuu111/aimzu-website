import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { motion } from 'motion/react';

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');
export { cx };

type BtnProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'md' | 'lg';
  icon?: ReactNode;
  iconRight?: ReactNode;
  disabled?: boolean;
};

/** Link styled as a button (all actions on this site are navigations). External links open safely in a new tab. */
export function Button({ variant = 'primary', size = 'md', icon, iconRight, disabled, className, children, href, ...rest }: BtnProps) {
  // Direct file downloads (installer) stay in the same tab: a new tab would stay empty or get caught by popup blockers / in-app browsers
  const external = !!href?.startsWith('http') && !/\/releases\/download\//.test(href);
  const cls = cx(
    'group relative inline-flex select-none items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition-all duration-300 ease-out-expo',
    size === 'lg' ? 'h-13 px-7 text-[15px]' : 'h-10 px-5 text-sm',
    variant === 'primary' &&
      'bg-accent text-white shadow-[0_10px_30px_-10px_rgb(57_123_255/0.75),inset_0_1px_0_rgb(255_255_255/0.25)] hover:-translate-y-0.5 hover:bg-[#4a88ff] hover:shadow-[0_16px_40px_-12px_rgb(57_123_255/0.9),inset_0_1px_0_rgb(255_255_255/0.3)] active:translate-y-0',
    variant === 'secondary' && 'border border-line-strong bg-white/[0.03] text-text backdrop-blur hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.06]',
    variant === 'ghost' && 'text-muted hover:text-text',
    disabled && 'pointer-events-none cursor-not-allowed opacity-55 shadow-none',
    className
  );
  if (disabled) {
    return (
      <span className={cls} aria-disabled="true" role="link">
        {icon}
        {children}
        {iconRight}
      </span>
    );
  }
  return (
    <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {icon}
      {children}
      {iconRight && <span className="transition-transform duration-300 group-hover:translate-x-0.5">{iconRight}</span>}
    </a>
  );
}

/** Fades content in once it scrolls into view (motion respects prefers-reduced-motion via MotionConfig). */
export function Reveal({ children, delay = 0, y = 24, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ eyebrow, title, text, center = true, id }: { eyebrow: string; title: ReactNode; text?: ReactNode; center?: boolean; id?: string }) {
  return (
    <Reveal className={cx('mb-12 md:mb-16', center && 'mx-auto max-w-3xl text-center')}>
      <div className="eyebrow mb-4">{eyebrow}</div>
      <h2 id={id} className="display text-[40px] text-text sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {text && <p className={cx('mt-5 text-base leading-relaxed text-muted md:text-lg', center && 'mx-auto max-w-2xl')}>{text}</p>}
    </Reveal>
  );
}

/** Sets CSS variables for the .spotlight hover light. */
export function spotlight(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}
