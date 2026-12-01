import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { t } from '../content';
import { useRelease } from '../lib/release';
import { Reveal, SectionHeading, cx } from './ui';

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  const released = useRelease().status === 'available';
  return (
    <section id="faq" className="relative border-t border-line bg-bg-2/60 py-24 md:py-32" aria-labelledby="faq-title">
      <div className="container-x max-w-[860px]">
        <SectionHeading id="faq-title" eyebrow={t.faq.eyebrow} title={t.faq.title} />
        <Reveal>
          <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-bg/60">
            {t.faq.items.map((item, i) => {
              const isOpen = open === i;
              const btn = `${base}-q${i}`;
              const panel = `${base}-a${i}`;
              return (
                <div key={item.q}>
                  <h3>
                    <button
                      id={btn}
                      aria-expanded={isOpen}
                      aria-controls={panel}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left transition-colors duration-300 hover:bg-white/[0.02] md:px-7 md:py-6"
                    >
                      <span className={cx('text-[16px] font-semibold transition-colors md:text-[17px]', isOpen ? 'text-text' : 'text-text/85')}>{item.q}</span>
                      <span
                        className={cx(
                          'grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-out-expo',
                          isOpen ? 'rotate-45 border-accent/40 bg-accent/15 text-cyan' : 'border-line text-muted'
                        )}
                        aria-hidden="true"
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panel}
                        role="region"
                        aria-labelledby={btn}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-6 text-[15px] leading-relaxed text-muted md:px-7">{released && item.aReleased ? item.aReleased : item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
