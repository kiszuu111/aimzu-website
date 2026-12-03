// ─────────────────────────────────────────────────────────────────────────────
//  Central website configuration – the only file you need to edit for links and releases.
//  Never put API keys, bot tokens or other secrets here: everything in this folder is public.
// ─────────────────────────────────────────────────────────────────────────────

export interface PinnedRelease {
  /** e.g. "1.6.0" */
  version: string;
  /** ISO date of publication, e.g. "2027-01-15" */
  date: string;
  /** exact size of the installer in bytes */
  sizeBytes: number;
  /** direct https link to the PUBLISHED installer (e.g. a GitHub Releases asset) */
  url: string;
}

export const site = {
  name: 'AIMZU',

  /** Discord invite link (https://discord.gg/…). null = shown as "coming soon". */
  discordInvite: 'https://discord.gg/ER9WSdBwdZ' as string | null,

  /** Public GitHub repository, e.g. { owner: 'your-name', repo: 'aimzu' }. null = GitHub link hidden. */
  github: { owner: 'kiszuu111', repo: 'aimzu-website' } as { owner: string; repo: string } | null,

  /**
   * Automatically show the latest published GitHub release (version, date, size, download link).
   * Uses the public GitHub API from the visitor's browser – no key needed. Requires `github`.
   */
  autoRelease: true,

  /** Optional: pin a release manually (overrides the automatic lookup). Only use a REAL, published file. */
  release: null as PinnedRelease | null,

  /**
   * Download counter = number of AIMZU accounts (one per person; updates and reinstalls don't count).
   * Public values of the app's Supabase project (the publishable key is meant for clients). null = counter hidden.
   */
  stats: { url: 'https://gabdyufrzxmvttwkcpyq.supabase.co', key: 'sb_publishable_CPz2neN1NypWWmyA0Exndg_ZuRVsZmG' } as { url: string; key: string } | null,

  /** Installer file name pattern inside a GitHub release */
  installerPattern: /^AIMZU-Setup-.*\.exe$/i
} as const;

export const githubUrl = site.github ? `https://github.com/${site.github.owner}/${site.github.repo}` : null;
