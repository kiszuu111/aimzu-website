import { Activity, BarChart3, Bot, CalendarHeart, Cloud, Crosshair, Dumbbell, Flag, Flame, Gauge, ListChecks, Map as MapIcon, MessageCircle, Sparkles, Swords, Target, TrendingUp, Trophy, Users, type LucideIcon } from 'lucide-react';
import { t } from '../content';
import { Reveal, SectionHeading, spotlight } from './ui';

const ICONS: Record<string, LucideIcon> = {
  stats: BarChart3,
  rr: TrendingUp,
  kovaaks: Crosshair,
  warmup: Flame,
  coach: Sparkles,
  todo: ListChecks,
  replay: MapIcon,
  plan: Dumbbell,
  goals: Flag,
  behavior: Swords,
  weapons: Target,
  ai: Bot,
  training: Flame,
  agents: Users,
  achievements: Trophy,
  recap: CalendarHeart,
  discord: MessageCircle,
  tools: Gauge,
  cloud: Cloud,
  tilt: Activity
};

export function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32" aria-labelledby="features-title">
      <div className="container-x">
        <SectionHeading id="features-title" eyebrow={t.features.eyebrow} title={t.features.title} text={t.features.text} />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {t.features.items.map((f, i) => {
            const Icon = ICONS[f.key];
            return (
              <Reveal key={f.key} delay={(i % 3) * 0.08}>
                <article onPointerMove={spotlight} className="card spotlight group h-full p-6 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-accent/30 md:p-7">
                  <div className="flex items-center justify-between">
                    <div className="grid h-11 w-11 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-cyan transition-colors duration-500 group-hover:bg-accent/15">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-faint">{f.label}</span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-text">{f.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{f.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${f.label} includes`}>
                    {f.points.map((p) => (
                      <li key={p} className="chip">
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-16 md:mt-20">
          <h3 className="mb-6 text-center text-sm font-semibold uppercase tracking-[0.2em] text-muted">{t.features.moreTitle}</h3>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {t.features.more.map((m) => {
              const Icon = ICONS[m.key];
              return (
                <div key={m.key} className="flex gap-4 bg-bg-2 p-5 transition-colors duration-300 hover:bg-[#0e1420] md:p-6">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.8} aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-text">{m.title}</div>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{m.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
