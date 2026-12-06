import { Calendar, Cpu, Download as DownloadIcon, HardDrive, Info, Loader2, Tag } from 'lucide-react';
import { t } from '../content';
import { formatCount, formatDate, formatSize, releasesPageUrl, useDownloads, useRelease } from '../lib/release';
import { WindowsIcon } from './icons';
import { Button, Reveal } from './ui';

export function Download() {
  const release = useRelease();
  const downloads = useDownloads();
  const r = release.status === 'available' ? release.release : null;
  const details = [
    { icon: Cpu, label: t.download.labels.platform, value: t.download.platform },
    { icon: Tag, label: t.download.labels.version, value: r ? `v${r.version}` : t.download.notYet },
    { icon: HardDrive, label: t.download.labels.size, value: r ? formatSize(r.sizeBytes) : '—' },
    { icon: Calendar, label: t.download.labels.date, value: r ? formatDate(r.date) : '—' }
  ];

  return (
    <section id="download" className="relative py-24 md:py-32" aria-labelledby="download-title">
      <div className="container-x">
        <Reveal>
          <div className="card relative overflow-hidden px-6 py-14 text-center sm:px-10 md:py-20">
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <div className="absolute -top-1/2 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(57_123_255/0.32),transparent)] blur-2xl" />
              <div className="grid-bg absolute inset-0 opacity-50" />
            </div>
            <div className="relative">
              <div className="eyebrow mb-4">{t.download.eyebrow}</div>
              <h2 id="download-title" className="display text-5xl sm:text-6xl md:text-7xl">
                {t.download.title}
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-muted">{t.download.text}</p>

              <div className="mt-10 flex justify-center">
                {release.status === 'loading' ? (
                  <Button size="lg" disabled icon={<Loader2 className="h-5 w-5 animate-spin" />}>
                    {t.download.checking}
                  </Button>
                ) : r ? (
                  <Button href={r.url} size="lg" className="h-15 px-9 text-base" icon={<WindowsIcon className="h-5 w-5" />}>
                    {t.download.button}
                  </Button>
                ) : release.status === 'unknown' && releasesPageUrl ? (
                  <Button href={releasesPageUrl} size="lg" className="h-15 px-9 text-base" icon={<WindowsIcon className="h-5 w-5" />}>
                    {t.download.button}
                  </Button>
                ) : (
                  <Button size="lg" disabled className="h-15 px-9 text-base" icon={<WindowsIcon className="h-5 w-5" />}>
                    {t.download.soonButton}
                  </Button>
                )}
              </div>
              {downloads !== null && (
                <p className="mt-4 flex items-center justify-center gap-1.5 text-sm text-muted" title={t.download.countHint}>
                  <DownloadIcon className="h-4 w-4 text-cyan" aria-hidden="true" />
                  <span className="font-semibold text-text tabular-nums">{t.download.count(formatCount(downloads))}</span>
                </p>
              )}
              {release.status === 'none' && <p className="mx-auto mt-5 max-w-lg text-sm text-muted">{t.download.soonNote}</p>}

              <dl className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line text-left md:grid-cols-4">
                {details.map((d) => (
                  <div key={d.label} className="bg-bg-2/90 p-4 md:p-5">
                    <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-faint">
                      <d.icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {d.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-text">{d.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mx-auto mt-8 max-w-3xl text-left">
                <h3 className="text-sm font-semibold text-text">{t.download.requirementsTitle}</h3>
                <ul className="mt-3 grid gap-2 text-sm text-muted md:grid-cols-3">
                  {t.download.requirements.map((req) => (
                    <li key={req} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                      {req}
                    </li>
                  ))}
                </ul>
                {r && (
                  <p className="mt-5 flex items-start gap-2 text-xs text-faint">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {t.download.unsigned}
                  </p>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
