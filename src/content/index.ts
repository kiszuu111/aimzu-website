import { en, type Content } from './en';

// Prepared for more languages: add e.g. `import { de } from './de'` (de: Content) and register it here.
const LANGS: Record<string, Content> = { en };

export const lang = 'en';
export const t: Content = LANGS[lang];
