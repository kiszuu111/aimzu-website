import { Bug, LifeBuoy, Lightbulb, Megaphone, RefreshCw, type LucideIcon } from 'lucide-react';
import { t } from '../content';
import { site } from '../config/site';
import { DiscordIcon } from './icons';
import { Button, Reveal, spotlight } from './ui';

const ICONS: Record<string, LucideIcon> = { announcements: Megaphone, updates: RefreshCw, support: LifeBuoy, bugs: Bug, ideas: Lightbulb };

export function Community() {
  return (
    <section id="community" className="relative py-24 md:py-32" aria-labelledby="community-title">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="eyebrow mb-4">{t.community.eyebrow}</div>
            <h2 id="community-title" className="display text-5xl md:text-6xl">
              {t.community.title}
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">{t.community.text}</p>
            <div className="mt-9">
              {site.discordInvite ? (
                <Button href={site.discordInvite} size="lg" icon={<DiscordIcon className="h-5 w-5" />}>
                  {t.community.button}
                </Button>
              ) : (
                <Button size="lg" variant="secondary" disabled icon={<DiscordIcon className="h-5 w-5" />}>
                  {t.community.soonButton}
                </Button>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card p-2">
              <div className="flex items-center justify-between px-4 pt-3 pb-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-faint">{t.community.planned}</span>
                <DiscordIcon className="h-4 w-4 text-faint" />
              </div>
              <ul>
                {t.community.channels.map((c) => {
                  const Icon = ICONS[c.key];
                  return (
                    <li key={c.key} onPointerMove={spotlight} className="spotlight relative flex items-start gap-4 rounded-2xl px-4 py-4 transition-colors duration-300 hover:bg-white/[0.025]">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-bg text-cyan">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <div>
                        <div className="font-semibold text-text">
                          <span className="text-faint">#</span> {c.title.toLowerCase().replace(/\s+/g, '-')}
                        </div>
                        <p className="mt-0.5 text-sm text-muted">{c.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
