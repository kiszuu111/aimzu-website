import { lang, t } from '../content';
import { changelog } from '../content/changelog';
import { formatDate, useRelease } from '../lib/release';
import { Reveal, SectionHeading, cx } from './ui';

export function Changelog() {
  const release = useRelease();
  // Eine als "upcoming" eingetragene Version gilt als veröffentlicht, sobald genau diese Version auf GitHub erschienen ist.
  const entries = changelog.map((e) =>
    e.status === 'upcoming' && e.kind !== 'website' && release.status === 'available' && release.release.version === e.version ? { ...e, status: 'released' as const, date: release.release.date } : e
  );
  return (
    <section id="changelog" className="relative border-t border-line bg-bg-2/60 py-24 md:py-32" aria-labelledby="changelog-title">
      <div className="container-x max-w-[900px]">
        <SectionHeading id="changelog-title" eyebrow={t.changelog.eyebrow} title={t.changelog.title} />
        <ol className="relative space-y-6 border-l border-line pl-6 md:pl-10">
          {entries.map((e) => (
            <li key={`${e.kind ?? 'app'}-${e.version}`} className="relative">
              <span
                className={cx('absolute top-7 -left-[29px] h-3 w-3 rounded-full border-2 border-bg md:-left-[45px]', e.status === 'released' ? 'bg-cyan' : 'bg-accent shadow-[0_0_0_4px_rgb(57_123_255/0.2)]')}
                aria-hidden="true"
              />
              <Reveal>
                <article className="card p-6 md:p-8">
                  <header className="flex flex-wrap items-center gap-3">
                    <span className="font-display text-2xl font-bold text-text">{e.kind === 'website' ? `Website Fix ${e.version}` : `v${e.version}`}</span>
                    {e.status === 'upcoming' ? (
                      <span className="chip border-accent/30 bg-accent/10 text-[#9fc2ff]">{t.changelog.upcoming}</span>
                    ) : (
                      <time className="chip" dateTime={e.date ?? undefined}>
                        {e.date ? formatDate(e.date) : ''}
                      </time>
                    )}
                  </header>
                  {e.text[lang].title && <h3 className="mt-3 text-lg font-semibold text-text">{e.text[lang].title}</h3>}
                  {(
                    [
                      ['added', t.changelog.added, 'text-cyan'],
                      ['improved', t.changelog.improved, 'text-[#9fc2ff]'],
                      ['fixed', t.changelog.fixed, 'text-[#7ee0b5]']
                    ] as const
                  ).map(([k, label, color]) =>
                    e.text[lang][k].length ? (
                      <div key={k} className="mt-5">
                        <div className={cx('text-[11px] font-semibold uppercase tracking-[0.18em]', color)}>{label}</div>
                        <ul className="mt-2.5 space-y-2">
                          {e.text[lang][k].map((line) => (
                            <li key={line} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                              <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-faint" aria-hidden="true" />
                              {line}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null
                  )}
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
