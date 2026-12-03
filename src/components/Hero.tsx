import { lazy, Suspense, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowRight, Download, Sparkles } from 'lucide-react';
import { t } from '../content';
import { formatCount, useDownloads, useRelease } from '../lib/release';
import { Starfield } from './Starfield';
import { AppWindow } from './AppWindow';
import { Button, Reveal } from './ui';

const ParticleLogo = lazy(() => import('./ParticleLogo'));

export function Hero() {
  const release = useRelease();
  const downloads = useDownloads();
  const logoH = typeof window !== 'undefined' && window.innerWidth < 640 ? 180 : window.innerHeight < 860 ? 210 : 250;

  return (
    <section id="home" className="relative isolate overflow-hidden pt-[72px]" aria-labelledby="hero-title">
      {/* light & depth */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="grid-bg absolute inset-0 opacity-60" />
        <div className="animate-drift absolute top-[-22%] left-1/2 h-[780px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(57_123_255/0.28),transparent)] blur-2xl" />
        <div className="absolute top-[18%] left-[12%] h-[340px] w-[340px] rounded-full bg-[radial-gradient(closest-side,rgb(85_200_255/0.10),transparent)] blur-2xl" />
        <Starfield className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="container-x flex flex-col items-center pt-6 text-center md:pt-8">
        <div className="w-full max-w-[720px]" style={{ height: logoH }}>
          <Suspense fallback={<div style={{ height: logoH }} />}>
            <ParticleLogo height={logoH} />
          </Suspense>
        </div>

        <Reveal delay={0.15} y={12}>
          <a href="#ai" className="chip mt-2 border-accent/25 bg-accent/[0.06] text-[12.5px] text-[#9fc2ff] transition hover:border-accent/50 hover:text-text">
            <Sparkles className="h-3.5 w-3.5" />
            {release.status === 'available' && Number(release.release.version.split('.')[0]) >= 2 ? t.hero.pillAi(release.release.version) : t.hero.pillNext}
          </a>
        </Reveal>

        <Reveal delay={0.25}>
          <h1 id="hero-title" className="display mt-5 text-[50px] sm:text-7xl md:text-[88px] lg:text-[100px]">
            <span className="block text-text">{t.hero.title1}</span>
            <span className="text-gradient block pb-2">{t.hero.title2}</span>
          </h1>
        </Reveal>

        <Reveal delay={0.35}>
          <p className="mt-4 text-xl font-medium text-text md:text-2xl">{t.hero.subtitle}</p>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-muted md:text-lg">{t.hero.text}</p>
        </Reveal>

        <Reveal delay={0.45}>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <Button href={release.status === 'available' ? release.release.url : '#download'} size="lg" icon={<Download className="h-[18px] w-[18px]" />}>
              {t.hero.download}
            </Button>
            <Button href="#features" size="lg" variant="secondary" iconRight={<ArrowRight className="h-4 w-4" />}>
              {t.hero.explore}
            </Button>
          </div>
          <p className="mt-5 text-sm tracking-wide text-faint">
            {t.hero.note}
            {downloads !== null && (
              <span title={t.download.countHint}>
                {' · '}
                <span className="font-semibold text-muted tabular-nums">{t.download.count(formatCount(downloads))}</span>
              </span>
            )}
          </p>
        </Reveal>
      </div>

      <ProductPreview />
    </section>
  );
}

/** Large app preview that tilts upright while scrolling into view. */
function ProductPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 25%'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 22, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [reduce ? 1 : 0.4, 1]);

  return (
    <div className="container-x relative mt-20 pb-8 md:mt-28 md:pb-12" aria-labelledby="preview-title">
      <Reveal className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
        <div className="eyebrow mb-3">{t.preview.eyebrow}</div>
        <h2 id="preview-title" className="display text-4xl md:text-5xl">
          {t.preview.title}
        </h2>
        <p className="mt-4 text-muted md:text-lg">{t.preview.text}</p>
      </Reveal>

      <div ref={ref} className="relative mx-auto max-w-[1100px] [perspective:1600px]">
        <div className="pointer-events-none absolute inset-x-[8%] -bottom-10 top-[20%] -z-10 rounded-[40px] bg-[radial-gradient(closest-side,rgb(57_123_255/0.35),transparent)] blur-3xl" aria-hidden="true" />
        <motion.div style={{ rotateX, scale, opacity, transformOrigin: '50% 0%' }}>
          <AppWindow image="home" alt={t.meta.heroAlt} priority />
        </motion.div>
        <div className="absolute -top-3 right-4 md:right-8">
          <span className="chip border-line-strong bg-bg/80 backdrop-blur">{t.preview.badge}</span>
        </div>
      </div>
      <p className="mx-auto mt-6 max-w-2xl text-center text-xs leading-relaxed text-faint">{t.preview.caption}</p>
    </div>
  );
}
