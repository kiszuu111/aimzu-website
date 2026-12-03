# AIMZU Website

Official website for AIMZU – React + TypeScript + Vite + Tailwind CSS 4 + Lucide + Motion, with a Three.js particle logo in the hero.
Static site, free hosting on **Cloudflare Pages** (`*.pages.dev`), source on **GitHub Free**. No server, no database, no paid service.

```
website/
├─ index.html, privacy.html      pages (SEO + Open Graph meta tags)
├─ public/                       favicon, icons, og-image.png, screens/<lang>/*.webp, _headers (security headers)
├─ assets-src/screens-raw/       raw 2880×1800 app screenshots per language: en/, de/, fr/ (not committed, see .gitignore)
├─ scripts/build-images.mjs      generates icons, og-image and WebP screenshots
└─ src/
   ├─ config/site.ts             ← links (Discord, GitHub) and release settings – edit here
   ├─ content/en.ts              ← all texts (English); content/changelog.ts ← changelog
   ├─ components/                Nav, Hero, ParticleLogo, Features, HowItWorks, Showcase, Download, Changelog, Community, Faq, Footer, PrivacyPage
   └─ lib/                       logo geometry (copy of the app's src/shared/logo.ts), release lookup,
                                 ai-models.ts (copy of the app's model catalog + recommendation, GPU detection in the browser)
```

## Local development

Requires Node.js 22+.

```powershell
cd website
npm install
npm run dev        # http://localhost:5173
npm run build      # type check + production build → dist/
npm run preview    # serve dist/ on http://localhost:4173
npm run images     # regenerate icons, og-image and screenshots (needs Node 23.6+ for the .ts import)
```

## What is real, what is a placeholder

| Area | State |
|---|---|
| Features, FAQ, changelog texts | match the desktop app (v2.0.0 with local AI coach; v1.6.0 is the last published release) |
| AI coach section | example answer = real output of the local model (Qwen3.5 9B) on a sample round; model finder uses the same thresholds as the app |
| Changelog 2.0.0 | marked “in development” and switches to “released” (with the GitHub date) automatically once a GitHub release `v2.0.0` exists |
| Screenshots | real screenshots of the desktop app with **sample data** (dev test matches + synthetic KovaaK's runs) – no personal data |
| Download | shows **"Coming soon"** until a real release exists (see below). No invented version, size or date. |
| Discord | placeholder ("coming soon") until you set an invite link |
| GitHub | hidden/"coming soon" until you set the repository |
| Privacy page | describes the website and the app as they actually work |

## Changing links and releases – `src/config/site.ts`

```ts
discordInvite: 'https://discord.gg/your-invite',          // activates all Discord buttons
github: { owner: 'your-github-name', repo: 'aimzu' },     // GitHub links + automatic release lookup
autoRelease: true,                                       // newest GitHub release → download button
release: null                                            // or pin a release manually (real file only!)
```

With `github` set and `autoRelease: true`, the download section asks the public GitHub API for the latest release and uses the
first asset matching `AIMZU-Setup-*.exe` – version, date, size and download link then come directly from GitHub.

## Adding an update to the changelog

Open `src/content/changelog.ts`, copy the template at the top of the file and add the new entry at the top of the list.
Only use status `released` with the real publication date.

## Adding a language

Available: English, German, French. The language is chosen from `?lang=`, the saved choice (switcher in the navigation) or the browser language.
To add one, copy `src/content/en.ts` (e.g. `es.ts`), translate the values (the type `Content` checks that nothing is missing) and register it in `LANGS` in `src/content/index.ts`.

---

## Current setup: GitHub Pages (live)

- **Website:** https://kiszuu111.github.io/aimzu-website/
- **Repository:** https://github.com/kiszuu111/aimzu-website
- **Automatic deployment:** `.github/workflows/deploy.yml` builds and publishes the site on every push to `main` (GitHub Actions, free).
  Progress: repository → *Actions* tab.
- **Download:** the latest GitHub release with an `AIMZU-Setup-*.exe` asset is picked up automatically – all download buttons start the installer download directly.

To update the website: change files in this folder, then `git add -A`, `git commit -m "…"`, `git push`. About one minute later the change is live.

To publish a new app version: build the installer (`npm run dist` in the VALZU folder), create a new release with tag `v<version>` on GitHub and attach the `.exe` – the website shows it automatically. Add the entry to `src/content/changelog.ts`.

## Alternative: Cloudflare Pages – step by step (free)

> Optional. Only needed if you prefer a `*.pages.dev` address. Build with `BASE_PATH` unset and `SITE_URL=https://<project>.pages.dev`.

### 1. Put the website on GitHub

Recommended: a repository that contains **only the `website` folder** (the desktop app's source code stays private on your PC).

**Option A – GitHub website (no Git needed):**
1. Sign in at github.com → **New repository** → name e.g. `aimzu` → Public or Private → *Create repository*.
2. *uploading an existing file* → drag in the **contents** of the `website` folder **except** `node_modules` and `dist`.
3. *Commit changes*.

**Option B – Git / GitHub Desktop:**
```powershell
cd website
git init
git add .
git commit -m "AIMZU website"
git branch -M main
git remote add origin https://github.com/<your-name>/aimzu.git
git push -u origin main
```
`.gitignore` already excludes `node_modules/`, `dist/`, `.env` files and the raw screenshots.

### 2. Connect Cloudflare Pages (automatic deployment)

1. Create a free account at dash.cloudflare.com.
2. **Workers & Pages → Create → Pages → Connect to Git** → allow access to your GitHub repository.
3. Build settings:
   | Setting | Value |
   |---|---|
   | Framework preset | Vite (or None) |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Root directory | `/` (if the repo contains only the website) – or `website` if you push the whole VALZU folder |
   | Environment variable | `NODE_VERSION` = `22` |
4. **Save and Deploy.** After ~1 minute the site is live at `https://<project-name>.pages.dev`.

From now on **every push to `main` updates the website automatically**; pull requests get their own preview URL.

### 3. Set the final address

Canonical links, the sitemap and the Open Graph image need the absolute URL. The default is `https://aimzu.pages.dev`.
If your project got a different address: Cloudflare Pages → *Settings → Environment variables* → add `SITE_URL` = `https://<your-project>.pages.dev` → redeploy.

### 4. Publish a release (when the app is ready)

1. In the VALZU folder: `npm run dist` → `release\AIMZU-Setup-<version>.exe`.
2. GitHub repository → **Releases → Draft a new release** → tag `v<version>` → upload the `.exe` → *Publish release*.
3. Set `github` in `src/config/site.ts` (once) and push → the download button, version, size and date appear automatically.

GitHub allows release files up to 2 GB for free; the installer is ~120 MB.

### 5. Check the social preview

After deploying, paste your URL into Discord – it shows `public/og-image.png` with title and description.

---

## Security & privacy

- No API keys, bot tokens or credentials anywhere in this folder – everything here is public.
- No cookies, no analytics, no external fonts/CDNs (fonts are bundled via Fontsource).
- `public/_headers` sets a strict Content-Security-Policy, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy` and `Permissions-Policy`.
- All external links use `rel="noopener noreferrer"`.

**Before going public in Germany/EU:** websites that are not purely private usually need a legal notice (Impressum) and a privacy
policy naming the responsible person. This site deliberately contains **no invented legal details** – add your real information
(or have it checked) before you share the site publicly.

## Performance & accessibility

- Three.js (~540 kB) is loaded lazily after the first paint; the hero animation renders only while visible, uses fewer spheres on
  weaker/touch devices and shows a static logo without WebGL or with `prefers-reduced-motion`.
- All scroll/hover animations respect `prefers-reduced-motion`.
- Responsive WebP screenshots (960/1600 px) with `srcset`, lazy loading below the fold.
- Skip link, semantic landmarks, accessible accordion (`aria-expanded`/`aria-controls`), visible focus rings, alt texts.

## AI coach section – keeping it in sync

`src/lib/ai-models.ts` is a copy of the model catalog and `recommend()` from the desktop app (`src/shared/local-ai.ts`).
When models or thresholds change in the app, update this file too. The graphics card is read via WebGL
(`WEBGL_debug_renderer_info`) only in the visitor's browser and mapped to a typical VRAM size – nothing is sent.
