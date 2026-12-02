import type { ReactNode } from 'react';
import { MotionConfig } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { lang } from '../content';
import { privacy, PRIVACY_UPDATED } from '../content/privacy';
import { Nav } from './Nav';
import { Footer } from './Footer';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl font-bold text-text md:text-3xl">{title}</h2>
      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted [&_a]:text-cyan [&_a]:underline-offset-4 hover:[&_a]:underline [&_strong]:text-text [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:list-disc">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  const p = privacy[lang];
  return (
    <MotionConfig reducedMotion="user">
      <Nav base={import.meta.env.BASE_URL} />
      <main id="main" className="relative pt-[72px]">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgb(57_123_255/0.16),transparent)]" aria-hidden="true" />
        <article className="container-x max-w-[820px] py-16 md:py-24">
          <a href={import.meta.env.BASE_URL} className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-text">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {p.back}
          </a>
          <div className="eyebrow mt-10 mb-4">{p.eyebrow}</div>
          <h1 className="display text-5xl md:text-6xl">{p.title}</h1>
          <p className="mt-4 text-sm text-faint">
            {p.updated}: {PRIVACY_UPDATED[lang]}
          </p>
          {p.sections.map((s) => (
            <Section key={s.title} title={s.title}>
              {s.body}
            </Section>
          ))}
        </article>
      </main>
      <Footer base={import.meta.env.BASE_URL} />
    </MotionConfig>
  );
}
