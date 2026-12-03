import { useEffect, useMemo, useState } from 'react';
import { BrainCircuit, Cpu, Gamepad2, HardDriveDownload, MessageSquare, ScanSearch, ShieldCheck, Sparkles, Trophy, type LucideIcon } from 'lucide-react';
import { t } from '../content';
import { detectGpu, gib, MODELS, recommend, RUNTIME, type DetectedGpu, type Fit, type ModelId } from '../lib/ai-models';
import { Reveal, SectionHeading, cx, spotlight } from './ui';

const ICONS: Record<string, LucideIcon> = {
  rounds: Sparkles,
  match: Trophy,
  chat: MessageSquare,
  honest: ShieldCheck,
  private: Cpu,
  game: Gamepad2
};

const LABEL_STYLE: Record<string, string> = {
  confirmed: 'bg-[#33e1a0]/12 text-[#5ff0b8]',
  strong: 'bg-cyan/10 text-cyan',
  guess: 'bg-[#ffb547]/12 text-[#ffc56b]',
  insufficient: 'bg-white/[0.06] text-muted'
};

const FIT_STYLE: Record<Fit, string> = {
  gpu: 'border-[#33e1a0]/30 bg-[#33e1a0]/10 text-[#5ff0b8]',
  partial: 'border-cyan/30 bg-cyan/10 text-cyan',
  cpu: 'border-[#ffb547]/30 bg-[#ffb547]/10 text-[#ffc56b]',
  no: 'border-[#ff5a6e]/30 bg-[#ff5a6e]/10 text-[#ff8a98]'
};

export function AiCoach() {
  const a = t.ai;
  return (
    <section id="ai" className="relative overflow-hidden border-t border-line py-24 md:py-32" aria-labelledby="ai-title">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-[-10%] left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(57_123_255/0.16),transparent)] blur-2xl" />
      </div>
      <div className="container-x">
        <SectionHeading id="ai-title" eyebrow={a.eyebrow} title={a.title} text={a.text} />

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10">
          {/* Pillars */}
          <div className="grid gap-4 sm:grid-cols-2">
            {a.pillars.map((p, i) => {
              const Icon = ICONS[p.key];
              return (
                <Reveal key={p.key} delay={(i % 2) * 0.06}>
                  <article onPointerMove={spotlight} className="card spotlight h-full p-5 transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-accent/30">
                    <div className="grid h-10 w-10 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-cyan">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-text">{p.title}</h3>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{p.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Example answer */}
          <Reveal delay={0.1}>
            <figure className="card overflow-hidden">
              <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <BrainCircuit className="h-[18px] w-[18px] text-accent" strokeWidth={1.8} />
                  <span className="font-semibold text-text">{a.example.title}</span>
                  <span className="chip !py-0.5 text-[11px]">{a.example.badge}</span>
                </div>
                <span className="text-xs text-faint">{a.example.round}</span>
              </div>
              <div className="space-y-2 px-5 py-4 text-[14.5px]">
                {a.example.lines.map((l, i) =>
                  l.kind === 'heading' ? (
                    <div key={i} className="pt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-faint first:pt-0">
                      {l.text}
                    </div>
                  ) : (
                    <div key={i} className="flex gap-2.5">
                      <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-white/30" aria-hidden="true" />
                      <p className="leading-relaxed text-text/90">
                        {l.text}{' '}
                        <span className={cx('inline-block rounded px-1.5 py-px align-middle text-[10px] font-semibold uppercase tracking-wider', LABEL_STYLE[l.label ?? 'guess'])}>{a.labels[l.label ?? 'guess']}</span>
                        {l.sources?.map((s) => (
                          <span key={s} className="ml-1 inline-block rounded bg-white/[0.05] px-1 align-middle text-[10px] text-faint">
                            {s}
                          </span>
                        ))}
                      </p>
                    </div>
                  )
                )}
              </div>
              <figcaption className="border-t border-line px-5 py-3 text-xs leading-relaxed text-faint">{a.example.caption}</figcaption>
            </figure>
          </Reveal>
        </div>

        <ModelFinder />
      </div>
    </section>
  );
}

const VRAM_OPTIONS = [0, 4, 6, 8, 12, 16, 24, 32];
const RAM_OPTIONS = [8, 16, 32, 64];

function ModelFinder() {
  const f = t.ai.finder;
  const [gpu, setGpu] = useState<DetectedGpu | null | 'pending'>('pending');
  const [vram, setVram] = useState(8);
  const [ram, setRam] = useState(16);

  useEffect(() => {
    const g = detectGpu();
    setGpu(g);
    if (g?.integrated) setVram(0);
    else if (g?.vramGb) setVram(VRAM_OPTIONS.reduce((best, v) => (Math.abs(v - g.vramGb!) < Math.abs(best - g.vramGb!) ? v : best), 8));
  }, []);

  const rec = useMemo(() => recommend(vram, ram), [vram, ram]);
  const recModel = MODELS.find((m) => m.id === rec.model)!;

  return (
    <Reveal className="mt-16 md:mt-20">
      <div id="model-finder" className="card overflow-hidden">
        <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="border-b border-line p-6 md:p-8 lg:border-r lg:border-b-0">
            <div className="eyebrow mb-3">{f.eyebrow}</div>
            <h3 className="font-display text-3xl font-bold tracking-tight text-text">{f.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.text}</p>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-line bg-white/[0.02] px-4 py-3 text-sm">
              <ScanSearch className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
              <div className="min-w-0 text-muted">
                {gpu === 'pending' ? f.detecting : gpu === null ? f.notDetected : gpu.integrated ? f.integrated(gpu.name) : gpu.vramGb ? f.detected(gpu.name, gpu.vramGb) : f.detectedUnknown(gpu.name)}
              </div>
            </div>

            <fieldset className="mt-6">
              <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-faint">{f.vram}</legend>
              <div className="flex flex-wrap gap-1.5">
                {VRAM_OPTIONS.map((v) => (
                  <button key={v} type="button" aria-pressed={vram === v} onClick={() => setVram(v)} className={cx('rounded-full border px-3 py-1.5 text-sm transition', vram === v ? 'border-accent bg-accent/20 text-text' : 'border-line text-muted hover:border-line-strong hover:text-text')}>
                    {v === 0 ? f.noGpu : `${v} GB`}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="mt-4">
              <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-faint">{f.ram}</legend>
              <div className="flex flex-wrap gap-1.5">
                {RAM_OPTIONS.map((v) => (
                  <button key={v} type="button" aria-pressed={ram === v} onClick={() => setRam(v)} className={cx('rounded-full border px-3 py-1.5 text-sm transition', ram === v ? 'border-accent bg-accent/20 text-text' : 'border-line text-muted hover:border-line-strong hover:text-text')}>
                    {v} GB
                  </button>
                ))}
              </div>
            </fieldset>
            <p className="mt-6 text-xs leading-relaxed text-faint">{f.note}</p>
          </div>

          <div className="p-6 md:p-8" aria-live="polite">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-faint">{f.recommended}</div>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-display text-4xl font-bold tracking-tight text-text">{recModel.name}</span>
              <span className="text-sm text-muted">{rec.device === 'gpu' ? f.onGpu : f.onCpu}</span>
            </div>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.reason[rec.model === 'small' && rec.device === 'cpu' ? 'cpu' : rec.model]}</p>

            <ul className="mt-6 space-y-2.5">
              {MODELS.map((m) => {
                const fit = rec.fits[m.id as ModelId];
                const isRec = m.id === rec.model;
                return (
                  <li key={m.id} className={cx('flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3', isRec ? 'border-accent/40 bg-accent/[0.06]' : 'border-line bg-white/[0.015]')}>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-text">{m.name}</span>
                        <span className="text-xs text-faint">{f.tier[m.id]}</span>
                      </div>
                      <div className="mt-0.5 flex items-center gap-1.5 text-xs text-faint">
                        <HardDriveDownload className="h-3.5 w-3.5" />
                        {gib(m.sizeBytes).toFixed(1)} GB · {m.params}{m.activeParams ? ` · ${f.active(m.activeParams)}` : ''} · {m.license}
                      </div>
                    </div>
                    <span className={cx('rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider', FIT_STYLE[fit])}>{f.fit[fit]}</span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-faint">{f.runtime(RUNTIME.name, RUNTIME.version, RUNTIME.license)}</p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
