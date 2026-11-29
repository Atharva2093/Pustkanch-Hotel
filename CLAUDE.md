# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Static, mobile-first responsive website for Pustakanch Hotel (pustakanchhotel.com), a Nashik restaurant and reading space. It's a Next.js 16 App Router app built with `output: "export"` (`next.config.mjs`), so `npm run build` writes a plain static site to `out/`. There is no backend, API, auth or payments. The old CRA app and its `api.pustakanchhotel.com` backend were removed (see git history before the migration commit).

## Commands

```bash
npm run dev     # dev server
npm run build   # static export to out/ — also the only correctness check (no tests or linter configured)
npm start       # serve out/
```

Testing on a phone via the LAN IP (e.g. `http://192.168.x.x:3000`) relies on `allowedDevOrigins` in `next.config.mjs`. Without it, Next 16 blocks the dev scripts: the page renders but nothing interactive (drawer, share, forms) works.

## Architecture

- **Content lives in `data/`, never in the pages.** `site.js` holds contact details and the nav, `content.js` holds fixed Marathi/English copy, `menu.js` holds the full menu transcribed from the printed menu card (sections, dishes, prices; `price` is a number or a `[half, full]` pair), `videos.js` holds curated YouTube videos. At build time `lib/youtube.js` merges in the latest 15 uploads from the channel's RSS feed (dedupe + newest first; feed failure is ignored), so new uploads appear on the next build. `VideoList` shows 9 at a time and only loads an embed on tap. `articles.js` holds published articles (table + scans; small `-thumb` images in the grid, full scans opened on tap), `news.js` holds the newspaper clippings (images in `public/images/news/`), and `collections.js` holds the lists that used to come from the API (updates, videos, awards, gallery). Pages import these at build time.
- **Dynamic route** `app/update/[id]` uses `generateStaticParams` via `staticIds()` in `lib/meta.js`. Static export fails on an empty param list, so an empty list yields a placeholder id `none` that renders 404.
- **SEO:** every page exports `metadata = pageMeta({ title, description, path })` from `lib/meta.js`. Next merges metadata shallowly, so the helper always returns a complete `openGraph` block. Paths end with `/` because `trailingSlash: true`. JSON-LD: `restaurantLd` (home) and Person on `/aajinbadal/`. `app/sitemap.js`, `robots.js` and `manifest.js` need `dynamic = "force-static"` for export.
- **Client components are kept to six:** `LangToggle` (header मराठी/English switch; loads Google's website translator only after a visitor picks English, stores the choice in Google's `googtrans` cookie, and patches `removeChild`/`insertBefore` so React survives Google's DOM rewrites), `LoadedMarker`, `Lightbox` (wraps a list; any `a[data-lightbox]` inside opens its image(s) in a same-page `<dialog>` instead of navigating), `VideoList`, `Header` (a native `<dialog>` drawer, opened by the hamburger, that closes on route change), and `ShareButton` (Web Share API with a clipboard fallback). Everything else is a server component. `MailForm` is a plain HTML form posted to FormSubmit (`https://formsubmit.co/<site.formsubmitId>`, the alias for pustakanchhotel@gmail.com), which emails the hotel and redirects to `/thank-you/`.
- **Styling:** one `app/globals.css` with tokens on `:root`: a warm neutral ramp and one accent, maroon `#8E2232`. Photo placeholders show a CSS shimmer until `LoadedMarker` (client, in the layout) sets `data-loaded` on each loaded img/iframe. Mobile-first: the base styles are the phone layout, and `@media (min-width: 768px)` and `(min-width: 1024px)` blocks at the end widen it (inline header nav, multi-column grids, side-by-side hero). `--col` sets the max content width per breakpoint. The font is Poppins (Devanagari + Latin) from `next/font/google` and are self-hosted at build time.
- **Images:** pre-optimized WebP files in `public/images/`, rendered with plain `<img>` with width/height set (`images.unoptimized`, since export has no image server). Icons are inline SVG paths in `components/Icon.js`, and there is no icon library.
- `html lang="mr"`; most copy is Marathi. Keep the Marathi text verbatim when editing.
