import type { ReactNode } from 'react';
import { MotionConfig } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { site } from '../config/site';
import { Nav } from './Nav';
import { Footer } from './Footer';

const LAST_UPDATED = 'December 1, 2026';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl font-bold text-text md:text-3xl">{title}</h2>
      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted [&_a]:text-cyan [&_a]:underline-offset-4 hover:[&_a]:underline [&_strong]:text-text [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:list-disc">{children}</div>
    </section>
  );
}

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

export default function PrivacyPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav base={import.meta.env.BASE_URL} />
      <main id="main" className="relative pt-[72px]">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgb(57_123_255/0.16),transparent)]" aria-hidden="true" />
        <article className="container-x max-w-[820px] py-16 md:py-24">
          <a href={import.meta.env.BASE_URL} className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-text">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home
          </a>
          <div className="eyebrow mt-10 mb-4">Privacy</div>
          <h1 className="display text-5xl md:text-6xl">Privacy</h1>
          <p className="mt-4 text-sm text-faint">Last updated: {LAST_UPDATED}</p>

          <Section title="In short">
            <ul>
              <li>This website uses <strong>no cookies, no analytics, no tracking and no advertising</strong>. There are no forms and no user accounts.</li>
              <li>The AIMZU desktop app stores your data <strong>locally on your PC</strong>. AIMZU does not operate servers that receive your data and the app contains no telemetry.</li>
              <li>Connections to third-party services happen only when you use the matching optional feature (listed below).</li>
            </ul>
          </Section>

          <Section title="This website">
            <p>
              <strong>Hosting.</strong> The website is hosted on Cloudflare Pages (Cloudflare, Inc.). When you open a page, your browser necessarily transmits technical
              information such as your IP address, the requested page, the time of the request and your browser’s user agent. Cloudflare processes this data to deliver
              the website and to protect it against abuse. Details: <a href="https://www.cloudflare.com/privacypolicy/" {...ext}>Cloudflare Privacy Policy</a>.
            </p>
            <p>
              <strong>No cookies or local storage.</strong> The website does not set cookies and does not store anything in your browser. Fonts and images are served from
              this website itself – no external font or CDN services are used.
            </p>
            {site.github && site.autoRelease && (
              <p>
                <strong>Release information.</strong> To show the latest download, your browser requests public release information directly from the GitHub API
                (api.github.com, GitHub, Inc.). See the <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement" {...ext}>GitHub Privacy Statement</a>.
              </p>
            )}
            <p>
              <strong>External links.</strong> Links to Discord, GitHub and other websites open third-party services with their own privacy policies. No data is sent to them
              unless you click such a link.
            </p>
          </Section>

          <Section title="The AIMZU desktop app">
            <p>
              <strong>Local data.</strong> Your account (username and a securely hashed password), statistics, routines and settings are stored in a local database on your PC
              (<code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[13px] text-text">%APPDATA%\AIMZU</code>). Optional API keys are encrypted with Windows Data Protection
              (DPAPI). AIMZU never asks for your Riot password.
            </p>
            <p>
              <strong>Optional connections</strong> – only when you use the feature:
            </p>
            <ul>
              <li>
                <strong>Official game images</strong> (rank icons, agent icons, minimaps) are downloaded once from valorant-api.com, a community mirror of game assets. No personal
                data is sent. Can be turned off in the app settings.
              </li>
              <li>
                <strong>Automatic Valorant sync</strong> sends your Riot ID and your own HenrikDev API key to api.henrikdev.xyz (a community service, not affiliated with Riot Games)
                to retrieve your match history and RR.
              </li>
              <li>
                <strong>KovaaK’s playlist lookup</strong> sends only the playlist code you enter to kovaaks.com when it is not found locally. Can be turned off in the app settings.
                Your KovaaK’s stats files are read locally and are not uploaded.
              </li>
              <li>
                <strong>Optional AI analysis</strong> sends an anonymized summary of your statistics (no Riot ID, username or teammate names) to Anthropic (Claude API) using your own
                API key – only after you explicitly consent, and each time with a preview of exactly what will be sent.
              </li>
            </ul>
          </Section>

          <Section title="Changes">
            <p>If the website or the app changes how data is handled, this page will be updated and the date above will change.</p>
          </Section>
        </article>
      </main>
      <Footer base={import.meta.env.BASE_URL} />
    </MotionConfig>
  );
}
