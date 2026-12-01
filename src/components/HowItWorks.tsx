import { motion } from 'motion/react';
import { BarChart3, Plug, Rocket } from 'lucide-react';
import { t } from '../content';
import { Reveal, SectionHeading } from './ui';

const ICONS = [Plug, BarChart3, Rocket];

export function HowItWorks() {
  return (
    <section id="how" className="relative border-y border-line bg-bg-2/60 py-24 md:py-32" aria-labelledby="how-title">
      <div className="container-x">
        <SectionHeading id="how-title" eyebrow={t.how.eyebrow} title={t.how.title} />
        <ol className="relative grid gap-12 md:grid-cols-3 md:gap-8">
          {/* connecting line (desktop) */}
          <div className="pointer-events-none absolute top-8 right-[16%] left-[16%] hidden h-px md:block" aria-hidden="true">
            <div className="h-full w-full bg-line" />
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent via-cyan to-accent"
              initial={{ width: '0%' }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true, margin: '-20%' }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            />
          </div>
          {t.how.steps.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <li key={s.n} className="relative">
                <Reveal delay={i * 0.15} className="flex flex-col items-center text-center">
                  <div className="relative grid h-16 w-16 place-items-center rounded-2xl border border-accent/25 bg-bg text-cyan shadow-[0_0_40px_-10px_rgb(57_123_255/0.6)]">
                    <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div className="mt-6 font-display text-sm font-bold tracking-[0.3em] text-accent">{s.n}</div>
                  <h3 className="mt-2 font-display text-3xl font-bold text-text">{s.title}</h3>
                  <p className="mt-3 max-w-xs text-[15px] text-text/90">{s.text}</p>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{s.detail}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
