import { en, type Content } from './en';
import { de } from './de';
import { fr } from './fr';

// Sprache: ?lang=… > gespeicherte Wahl > Browsersprache > Englisch. Umschalten speichert die Wahl und lädt neu.
export const LANGS = { en, de, fr } as const satisfies Record<string, Content>;
export type Lang = keyof typeof LANGS;
export const LANG_LABELS: Record<Lang, string> = { en: 'English', de: 'Deutsch', fr: 'Français' };

function detect(): Lang {
  const ok = (v: string | null | undefined): v is Lang => !!v && v in LANGS;
  try {
    const q = new URLSearchParams(location.search).get('lang');
    if (ok(q)) return q;
    const saved = localStorage.getItem('aimzu-lang');
    if (ok(saved)) return saved;
  } catch {
    /* Speicher gesperrt (privater Modus) */
  }
  const nav = (typeof navigator !== 'undefined' ? navigator.language : 'en').slice(0, 2).toLowerCase();
  return ok(nav) ? nav : 'en';
}

export const lang: Lang = typeof window === 'undefined' ? 'en' : detect();
export const t: Content = LANGS[lang];
if (typeof document !== 'undefined') document.documentElement.lang = lang;

export function setLang(l: Lang): void {
  try {
    localStorage.setItem('aimzu-lang', l);
  } catch {
    /* ignorieren */
  }
  const url = new URL(location.href);
  url.searchParams.delete('lang');
  location.replace(url.toString());
}
