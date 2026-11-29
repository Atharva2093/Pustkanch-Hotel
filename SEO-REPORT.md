# SEO, AEO, GEO & Performance Report: pustakanchhotel.com

Date: 2026-11-29. Audited the static build (`out/`, 19 HTML files) with a script that checks titles, descriptions, canonicals, robots, headings, alt text, JSON-LD and internal links, then fixed what it found and re-ran it.

## 0. The key finding: this is a restaurant, not lodging

Pustakanch Hotel is a pure-veg Maharashtrian **restaurant and reading space**. In Marathi, "हॉटेल" means restaurant. The site, menu and data show no rooms, check-in, or stays. So these parts of the brief were **not implemented, because they would be false claims**: room/booking keywords ("hotel rooms in Nashik", "book hotel online", "family stay", "check-in/check-out"), `Hotel` / `LodgingBusiness` schema, and room or accommodation pages.

Instead, the site now targets the searches that can actually bring guests, and states plainly (FAQ + llms.txt) that there are no rooms. That stops AI engines and Google from misdescribing the business.

## 1. Audit: issues found

| # | Issue | Severity | Status |
|---|---|---|---|
| 1 | Page titles had no location or keyword ("Menu \| पुस्तकांचं हॉटेल") | High | Fixed |
| 2 | Home/default meta description was 206 chars (cut off in results) | Medium | Fixed (150) |
| 3 | No FAQ / question-answer content for answer engines | High | Fixed |
| 4 | No `WebSite` or `FAQPage` schema; Restaurant schema lacked `priceRange`, `hasMenu` | Medium | Fixed |
| 5 | Google Maps embed existed in data but wasn't shown | Low | Fixed (lazy-loaded) |
| 6 | noindex pages (404, thank-you, placeholder) declared canonical = home page | Low | Fixed (no canonical) |
| 7 | No caching or security headers for static assets | Medium | Fixed (`_headers`) |
| 8 | No `llms.txt` | Low | Added |
| 9 | Home `h1` was a wordmark image with Marathi-only alt | Low | Fixed (adds "Pustakanch Hotel, Nashik") |
| — | Broken internal links / missing images | — | None found |
| — | Images missing `alt` | — | None found |
| — | Pages without exactly one `h1` | — | None (only the 404 placeholder) |
| — | Duplicate titles/descriptions on indexable pages | — | None |
| — | Mixed content (http://) | — | None |
| — | Sitemap / robots.txt | — | Already valid; kept |
| — | Trailing slash consistency | — | Already consistent (`trailingSlash: true`, canonicals end in `/`) |
| — | JS rendering | — | All content is static HTML, fully crawlable without JS |

## 2. Keyword strategy

**Primary (high intent, true to the business)**
- Pustakanch Hotel / पुस्तकांचं हॉटेल / आजीचं पुस्तकांचं हॉटेल (brand, incl. Marathi)
- veg restaurant in Nashik / pure veg restaurant Nashik
- restaurant near Ozar / hotel near Ozar (Marathi sense of "hotel")
- restaurant on Mumbai-Agra Highway Nashik
- Nashik misal / misal near Ozar

**Secondary / long tail**
- book cafe Nashik, restaurant with books Nashik, reading restaurant India
- pithla bhakri Nashik, Maharashtrian thali Nashik, handi special Nashik
- family restaurant for celebrations / school visit place near Nashik
- Bhimabai Jondhale, पुस्तकांची आई (entity and press searches)

**Deliberately not targeted:** hotel rooms, hotel booking, budget/family stay, Nashik Road / railway station / Panchavati / Trimbakeshwar proximity. The hotel is on the highway near Ozar, and no distances are verified.

## 3. Metadata (every indexable page)

Title template: `%s | पुस्तकांचं हॉटेल, Nashik`.

| Page | Title |
|---|---|
| / | Pustakanch Hotel Nashik \| पुस्तकांचं हॉटेल – Veg Restaurant, Ozar |
| /menu/ | Menu & Prices – Misal, Pithla Bhakri |
| /aajinbadal/ | आजी विषयी – Bhimabai Jondhale |
| /aboutus/ | About Us – Veg Restaurant & Library |
| /gallery/ | Gallery – Poetry Wall, Books & Awards |
| /videos/ | Videos – BBC, Loksatta & News Features |
| /news/ | News – Bhimabai Jondhale's Reading Movement |
| /articles/ | Articles & Magazine Features |
| /update/ | Latest Updates & Events |
| /feedback/, /qr/, policies | Unchanged titles; new keyword-bearing descriptions |

Every page has a unique description, a canonical URL, Open Graph and Twitter tags, `lang="mr"` and a viewport tag (via `lib/meta.js` and `app/layout.js`).

## 4. Structured data

- **Home:** `Restaurant` (name, alternate names, address, geo, phone, email, hours, founder, logo, images, `priceRange` ₹10–₹350 computed from the menu, `hasMenu`, `sameAs`), `WebSite`, and `FAQPage` (10 Q&As).
- **/menu/:** `Menu` with every section, item and price (already present).
- **/aajinbadal/:** `Person` (already present).
- **/videos/:** `ItemList` of videos (already present).
- **Not added:** `aggregateRating`, because Google disallows self-serving review markup for a business on its own site. The 4.4 ratings stay as visible text only.
- All JSON-LD blocks parse as valid JSON (checked). Still to run: Google Rich Results Test and validator.schema.org on the live URL.

## 5. AEO / GEO

- A **FAQ section** on the home page with 10 questions: what it is, rooms (no), location, hours, veg, signature dishes, price range, the 10% reading discount, events, and contact. It's built from native `<details>` elements with `h3` questions, mirrored in `FAQPage` JSON-LD. Every answer comes from verified data in `data/` (`data/faq.js`).
- **`/llms.txt`:** a factual entity summary with NAP, hours, offer, founder, key pages and official profiles. It's a discovery aid only, not a ranking factor.
- **Consistent entity description** across meta, schema, FAQ and llms.txt.

## 6. Local SEO

- NAP is identical everywhere because it comes from one source (`data/site.js`), used by the footer, Visit us, schema and FAQ.
- Geo coordinates, hours and the map link are in the schema; a lazy-loaded Google Maps embed is now in Visit us.
- **For the owner (Google Business Profile):** primary category "Vegetarian restaurant", secondary "Maharashtrian restaurant" / "Book store". Use the exact name "Pustakanch Hotel Relax Corner", the same phone and address, website = https://pustakanchhotel.com/ and menu link = /menu/. Post photos monthly and reply to reviews.

## 7. Performance and Core Web Vitals

Not measured: Lighthouse/PageSpeed weren't run (no live URL access from here), so there are no before/after scores. What the build shows:

- **LCP:** the hero image is the first slide, `loading="eager"` + `fetchpriority="high"`, a pre-sized WebP, never lazy.
- **CLS:** every `<img>` and the map iframe has width/height or aspect-ratio; the font uses `display: swap` and is self-hosted via `next/font`.
- **INP:** six small client components; the largest JS chunk is 72 KB gzipped (React/Next runtime). No third-party scripts load until a visitor picks English (Google Translate) or taps a video.
- **Images:** all 206 photos are already WebP; the largest is 181 KB (article scans, which only open on tap). Below-the-fold images use `loading="lazy"`.
- **Caching:** new `public/_headers` makes `/_next/static/*` immutable for 1 year and `/images/*` cache for 30 days. Brotli/gzip and HTTP/3 come from Cloudflare automatically.
- **Animations:** scroll reveals are CSS scroll-timeline (no JS, off-main-thread) and switch off for reduced-motion users.

## 8. Files changed

- `data/faq.js` (new), `public/llms.txt` (new), `public/_headers` (new)
- `data/site.js`: `metaDescription`
- `lib/meta.js`: default description, Restaurant additions, `websiteLd`, `faqLd`, no canonical on 404 meta
- `app/layout.js`: title default/template, keywords, Twitter description, phone format detection off
- `app/page.js`: FAQ section, map, extra JSON-LD, h1 alt
- `app/*/page.js`: titles and descriptions
- `app/not-found.js`, `app/thank-you/page.js`: drop inherited canonical
- `app/globals.css`: `.faq`, `.map`

## 9. Remaining manual tasks

1. ~~Confirm there are no rooms~~ Confirmed by the owner on 2026-11-29: no rooms or stays. Still check that the ₹10–₹350 range and hours are current.
2. Deploy, then run **PageSpeed Insights** (mobile + desktop) and the **Rich Results Test** on the live site.
3. **Google Search Console:** add a Domain property for `pustakanchhotel.com` (DNS TXT record in Cloudflare), submit `https://pustakanchhotel.com/sitemap.xml`, and request indexing for `/` and `/menu/`.
4. **Bing Webmaster Tools:** import the site from Search Console (one click), and it reads the same sitemap.
5. **GA4:** not added (no measurement ID; it would add a third-party script). If wanted, prefer Cloudflare Web Analytics (cookieless, no consent banner).
6. Make sure `www.pustakanchhotel.com` and the `*.pages.dev` URL redirect to the apex domain (Cloudflare → Rules → Redirect Rules / Pages custom domains).
7. Keep the Google Business Profile matching the website NAP; ask happy guests for Google reviews (never incentivised).
8. Earn genuine citations: the BBC, Loksatta and Maharashtra Times coverage already on /news/ could link back if the outlets agree.

### Monitoring checklist (Search Console, monthly)
Indexed pages (expect 13), impressions and CTR for "veg restaurant Nashik" / "Ozar" / brand terms, average position, top queries, Core Web Vitals report, crawl errors (Pages → Not indexed).
