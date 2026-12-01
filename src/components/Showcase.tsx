import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import { t } from '../content';
import { AppWindow } from './AppWindow';
import { Reveal, SectionHeading, cx } from './ui';

export function Showcase() {
  return (
    <section className="relative overflow-x-clip py-24 md:py-32" aria-labelledby="showcase-title">
      <div className="pointer-events-none absolute top-1/3 left-1/2 -z-10 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(57_123_255/0.10),transparent)] blur-3xl" aria-hidden="true" />
      <div className="container-x">
        <SectionHeading id="showcase-title" eyebrow={t.showcase.eyebrow} title={t.showcase.title} />
        <div className="flex flex-col gap-24 md:gap-36">
          {t.showcase.items.map((item, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={item.key} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                <Reveal className={cx('lg:col-span-4', flip && 'lg:order-2')}>
                  <div className="eyebrow mb-3">{item.label}</div>
                  <h3 className="display text-4xl md:text-[44px]">{item.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted md:text-[17px]">{item.text}</p>
                  <ul className="mt-6 space-y-2.5">
                    {item.points.map((p) => (
                      <li key={p} className="flex items-center gap-3 text-[15px] text-text/90">
                        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-cyan">
                          <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <motion.div
                  className={cx('relative lg:col-span-8', flip && 'lg:order-1')}
                  initial={{ opacity: 0, x: flip ? -40 : 40, scale: 0.97 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[32px] bg-[radial-gradient(closest-side,rgb(57_123_255/0.16),transparent)] blur-2xl" aria-hidden="true" />
                  <AppWindow image={item.image} alt={item.alt} />
                </motion.div>
              </article>
            );
          })}
        </div>
        <p className="mt-16 text-center text-xs text-faint">{t.preview.caption}</p>
      </div>
    </section>
  );
}
