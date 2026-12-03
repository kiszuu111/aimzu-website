import { t } from '../content';
import { githubUrl, site } from '../config/site';
import { Wordmark } from './LogoMark';
import { DiscordIcon, GithubIcon } from './icons';

export function Footer({ base = '' }: { base?: string }) {
  const product = [
    { href: `${base}#home`, label: t.nav.home },
    { href: `${base}#features`, label: t.nav.features },
    { href: `${base}#download`, label: t.nav.download },
    { href: `${base}#changelog`, label: t.nav.changelog }
  ];
  const resources = [
    { href: `${base}#faq`, label: t.nav.faq },
    { href: `${import.meta.env.BASE_URL}privacy`, label: t.footer.privacy }
  ];
  return (
    <footer className="relative border-t border-line bg-bg pt-16 pb-10" aria-label={t.meta.footerLabel}>
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark size={24} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{t.footer.description}</p>
            <div className="mt-6 flex items-center gap-2">
              {site.discordInvite ? (
                <a href={site.discordInvite} target="_blank" rel="noopener noreferrer" aria-label="Discord" className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition hover:border-white/20 hover:text-text">
                  <DiscordIcon className="h-[18px] w-[18px]" />
                </a>
              ) : (
                <span className="grid h-10 w-10 place-items-center rounded-full border border-line text-faint/60" title={`Discord – ${t.nav.soon}`} aria-label={`Discord – ${t.nav.soon}`}>
                  <DiscordIcon className="h-[18px] w-[18px]" />
                </span>
              )}
              {githubUrl ? (
                <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition hover:border-white/20 hover:text-text">
                  <GithubIcon className="h-[18px] w-[18px]" />
                </a>
              ) : (
                <span className="grid h-10 w-10 place-items-center rounded-full border border-line text-faint/60" title={`GitHub – ${t.nav.soon}`} aria-label={`GitHub – ${t.nav.soon}`}>
                  <GithubIcon className="h-[18px] w-[18px]" />
                </span>
              )}
            </div>
          </div>
          <nav className="md:col-span-3 md:col-start-7" aria-label={t.footer.product}>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-faint">{t.footer.product}</h2>
            <ul className="mt-4 space-y-2.5">
              {product.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-muted transition hover:text-text">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav className="md:col-span-3" aria-label={t.footer.resources}>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-faint">{t.footer.resources}</h2>
            <ul className="mt-4 space-y-2.5">
              {resources.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-muted transition hover:text-text">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                {site.discordInvite ? (
                  <a href={site.discordInvite} target="_blank" rel="noopener noreferrer" className="text-sm text-muted transition hover:text-text">
                    Discord
                  </a>
                ) : (
                  <span className="text-sm text-faint">Discord · {t.nav.soon}</span>
                )}
              </li>
              <li>
                {githubUrl ? (
                  <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-muted transition hover:text-text">
                    {t.footer.github}
                  </a>
                ) : (
                  <span className="text-sm text-faint">
                    {t.footer.github} · {t.nav.soon}
                  </span>
                )}
              </li>
            </ul>
          </nav>
        </div>

        <div className="hairline mt-14" />
        <div className="mt-8 flex flex-col gap-4 text-xs leading-relaxed text-faint">
          <p className="text-muted">{t.footer.copyright}</p>
          <p className="max-w-4xl">
            <span lang="en">{t.footer.riot}</span>
            {t.footer.riotTranslation && <span className="mt-1 block">{t.footer.riotTranslation}</span>}
          </p>
          <p className="max-w-4xl">{t.footer.kovaaks}</p>
        </div>
      </div>
    </footer>
  );
}
