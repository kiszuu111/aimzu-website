import { useEffect, useState } from 'react';
import { site, type PinnedRelease } from '../config/site';
import { lang, type Lang } from '../content';

const DATE_LOCALE: Record<Lang, string> = { en: 'en-US', de: 'de-DE', fr: 'fr-FR' };

export type ReleaseState = { status: 'loading' } | { status: 'none' } | { status: 'available'; release: PinnedRelease };

let pending: Promise<ReleaseState> | null = null;

/** Newest published GitHub release with an installer asset (public API, no key). Fetched once per page view. */
function fetchLatest(owner: string, repo: string): Promise<ReleaseState> {
  pending ??= fetch(`https://api.github.com/repos/${owner}/${repo}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } })
    .then((r) => (r.ok ? r.json() : null))
    .then((j: { tag_name?: string; published_at?: string; assets?: { name: string; size: number; browser_download_url: string }[] } | null): ReleaseState => {
      const asset = j?.assets?.find((a) => site.installerPattern.test(a.name));
      if (!j || !asset || !asset.browser_download_url.startsWith('https://')) return { status: 'none' };
      return {
        status: 'available',
        release: { version: (j.tag_name ?? '').replace(/^v/i, ''), date: j.published_at ?? '', sizeBytes: asset.size, url: asset.browser_download_url }
      };
    })
    .catch((): ReleaseState => ({ status: 'none' }));
  return pending;
}

/**
 * Latest published installer: a manually pinned release, otherwise the newest GitHub release.
 * Without either, the download section shows "Coming soon" – nothing is invented.
 */
export function useRelease(): ReleaseState {
  const gh = site.github;
  const [state, setState] = useState<ReleaseState>(() =>
    site.release ? { status: 'available', release: site.release } : gh && site.autoRelease ? { status: 'loading' } : { status: 'none' }
  );
  useEffect(() => {
    if (site.release || !gh || !site.autoRelease) return;
    let alive = true;
    void fetchLatest(gh.owner, gh.repo).then((s) => alive && setState(s));
    return () => {
      alive = false;
    };
  }, [gh]);
  return state;
}

export const formatSize = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;
export const formatDate = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString(DATE_LOCALE[lang], { year: 'numeric', month: 'long', day: 'numeric' });
};
