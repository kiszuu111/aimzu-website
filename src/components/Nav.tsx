import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Menu, X } from 'lucide-react';
import { lang, LANG_LABELS, LANGS, setLang, t, type Lang } from '../content';
import { site } from '../config/site';
import { useRelease } from '../lib/release';
import { Wordmark } from './LogoMark';
import { Button, cx } from './ui';
import { DiscordIcon } from './icons';

/** `base` = "" on the landing page, "/" on sub pages (so anchors point back to the landing page). */
export function Nav({ base = '' }: { base?: string }) {
  const links = [
    { id: 'home', label: t.nav.home },
    { id: 'ai', label: t.nav.ai },
    { id: 'features', label: t.nav.features },
    { id: 'how', label: t.nav.how },
    { id: 'changelog', label: t.nav.changelog },
    { id: 'faq', label: t.nav.faq }
  ];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // highlight the section currently in view
  useEffect(() => {
    if (base) return;
    const els = links.map((l) => document.getElementById(l.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [base]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const discord = site.discordInvite;
  // Direct installer download once a release is published, otherwise jump to the download section
  const release = useRelease();
  const downloadHref = release.status === 'available' ? release.release.url : `${base}#download`;

  return (
    <header className={cx('fixed inset-x-0 top-0 z-50 transition-all duration-500', scrolled || open ? 'border-b border-line bg-bg/75 backdrop-blur-xl' : 'border-b border-transparent')}>
      <nav className="container-x flex h-[72px] items-center justify-between gap-6" aria-label={t.meta.navLabel}>
        <a href={`${base}#home`} className="shrink-0" aria-label={t.meta.homeLabel}>
          <Wordmark />
        </a>

        {/* Menüpunkte erst ab xl: auf DE/FR sind sie deutlich länger als auf EN – darunter Menü-Knopf */}
        <ul className="hidden items-center gap-1 rounded-full border border-line bg-white/[0.02] p-1 xl:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`${base}#${l.id}`}
                aria-current={!base && active === l.id ? 'true' : undefined}
                className={cx(
                  'relative block rounded-full px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors duration-300 xl:px-4',
                  !base && active === l.id ? 'text-text' : 'text-muted hover:text-text'
                )}
              >
                {!base && active === l.id && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <LangSelect />
          {discord ? (
            <Button href={discord} variant="ghost" className="xl:hidden 2xl:inline-flex" icon={<DiscordIcon className="h-4 w-4" />}>
              {t.nav.discord}
            </Button>
          ) : (
            <span className="inline-flex h-10 items-center gap-2 px-3 text-sm font-medium text-faint xl:hidden 2xl:inline-flex" title={t.nav.soon}>
              <DiscordIcon className="h-4 w-4" /> {t.nav.discord}
              <span className="rounded-full border border-line px-2 py-0.5 text-[10px] uppercase tracking-wider">{t.nav.soon}</span>
            </span>
          )}
          <Button href={downloadHref} icon={<Download className="h-4 w-4" />}>
            {t.nav.download}
          </Button>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-line text-text xl:hidden"
          aria-label={open ? t.nav.close : t.nav.menu}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100dvh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-line bg-bg/95 backdrop-blur-xl xl:hidden"
          >
            <div className="container-x pt-4">
              <LangSelect />
            </div>
            <ul className="container-x flex flex-col gap-1 pt-4">
              {links.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.04 }}>
                  <a href={`${base}#${l.id}`} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-4 font-display text-3xl font-bold text-text hover:bg-white/[0.04]">
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="container-x mt-8 flex flex-col gap-3">
              <Button href={downloadHref} size="lg" onClick={() => setOpen(false)} icon={<Download className="h-4 w-4" />}>
                {t.nav.download}
              </Button>
              {discord ? (
                <Button href={discord} variant="secondary" size="lg" icon={<DiscordIcon className="h-4 w-4" />}>
                  {t.nav.discord}
                </Button>
              ) : (
                <Button variant="secondary" size="lg" disabled icon={<DiscordIcon className="h-4 w-4" />}>
                  {t.nav.discord} · {t.nav.soon}
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/** Sprachumschalter (EN/DE/FR) – speichert die Wahl und lädt die Seite neu. */
function LangSelect() {
  return (
    <label className="relative inline-flex h-10 items-center rounded-full border border-line px-3 text-sm text-muted hover:text-text">
      <span className="sr-only">{t.nav.language}</span>
      <select
        aria-label={t.nav.language}
        className="cursor-pointer appearance-none bg-transparent pr-1 font-medium uppercase outline-none"
        value={lang}
        onChange={(e) => setLang(e.target.value as Lang)}
      >
        {(Object.keys(LANGS) as Lang[]).map((l) => (
          <option key={l} value={l} className="bg-[#0b0d14] normal-case">
            {LANG_LABELS[l]}
          </option>
        ))}
      </select>
    </label>
  );
}
