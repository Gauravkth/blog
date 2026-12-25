# Apna Bollywood — source (v3: SEO + naye URLs + naye fonts)

Astro 5 static site + Sveltia CMS + Cloudflare Worker. Live: **https://apnabollywood.com**

---

## 1. URL structure (naya)

Purana: `apnabollywood.com/article/box-office-tracker-sample/`
Naya: **`apnabollywood.com/box-office/box-office-tracker-sample/`**

Rule: `/{category}/{slug}/`

| Category | URL ka pehla part | Example |
|---|---|---|
| News | `/news/` | `/news/salman-khan-next-film-announcement/` |
| Box Office | `/box-office/` | `/box-office/king-box-office-collection/` |
| Reviews | `/reviews/` | `/reviews/king-review/` |
| Features | `/features/` | `/features/bollywood-2026-report-card/` |

- **Slug** = headline se auto banta hai (chhote letters + hyphen). CMS me "URL slug" field se manually bhi set kar sakte hain.
- Slugs **lowercase** rakhe jaate hain — `King-Box-Office-Collection` aur `king-box-office-collection` Google ke liye do alag URL ban jaate hain, isliye sab lowercase-hyphen me.
- Purane `/article/...` links automatically naye URL par redirect hote hain (noindex redirect page) — backlinks nahi tootenge.

## 2. Fonts (self-hosted)

| Use | Font | File |
|---|---|---|
| Headlines / logo wordmark | **Fraunces** (variable serif, optical sizing) | `public/fonts/fraunces-latin.woff2` |
| Body / UI | **Inter** (variable) | `public/fonts/inter-latin.woff2` |

- Google Fonts CDN se **nahi** — files repo ke andar hain, `@font-face` `src/styles/global.css` ke top par.
- `preload` `src/layouts/Base.astro` me hai (fast first paint), `font-display: swap`.
- latin-ext files sirf tab download hoti hain jab un characters ki zaroorat ho.
- Font badalna ho: naya `.woff2` `public/fonts/` me daalein aur `--serif` / `--sans` tokens update karein.

## 3. Logo

- Header + footer dono me **same blue badge** (`public/logo-badge-512.png`) + wordmark "अपना Bollywood".
- Favicon / PWA icons: `favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png`, `logo-avatar.png`.
- Schema me publisher logo = `logo-badge-512.png` (512×512, Google ka minimum 112px se kaafi zyada).

## 4. SEO + schema (kya kahan hai)

| Cheez | File |
|---|---|
| Site constants (name, url, email, socials) | `src/lib/site.ts` |
| Category → URL slug + SEO copy | `src/lib/taxonomy.ts` |
| Schema builders (JSON-LD) | `src/lib/seo.ts` |
| `<head>` (title, description, canonical, robots, OG, Twitter, JSON-LD) | `src/layouts/Base.astro` |
| Author bylines + author page | `src/data/authors.ts`, `src/pages/author/[slug].astro` |
| Sitemap | `@astrojs/sitemap` → `sitemap-index.xml` (astro.config.mjs me settings) |
| Robots | `public/robots.txt` (admin + redirects disallow) |
| RSS | `src/pages/rss.xml.ts` |

### Page-wise schema

| Page | Structured data |
|---|---|
| Home | Organization + WebSite + CollectionPage + ItemList |
| Category (`/box-office/`) | Organization + BreadcrumbList + WebPage + CollectionPage + ItemList |
| Article | Organization + BreadcrumbList + WebPage + **NewsArticle** (News/Box Office) ya **BlogPosting** (Reviews/Features) + Person |
| Author | ProfilePage + Person (jobTitle, worksFor, bio) + ItemList |
| Static pages | Organization + BreadcrumbList + WebPage |

Article schema me: `headline, description, image, datePublished, dateModified, author (Person @id), publisher (Organization @id), mainEntityOfPage, articleSection, keywords, wordCount, inLanguage, isAccessibleForFree`.

> **Jaan-boojh kar nahi daala:** FAQPage / HowTo / fake AggregateRating. Google ne 2023 ke baad FAQ rich results sirf gov/health sites tak seemit kar diye aur fake ratings spam policy violation hai — isliye schema sirf wahi data dikhata hai jo page par asli me hai.

### Google policies — jo follow kiya gaya

1. **Helpful content / E-E-A-T** — About, Contact, Editorial Policy, Privacy, Terms pages + real bylines, author page, publish & update dates.
2. **Spam policies** — no cloaking, no hidden text, no keyword stuffing, self-referencing canonical har page par, koi auto-generated bina-review content nahi (policy me likha hai).
3. **Discover / Top stories ready** — `max-image-preview:large` robots meta, 1200×630 OG image, `datePublished`/`dateModified`, `NewsArticle` schema.
4. **Page experience** — zero JS framework, self-hosted fonts + preload, `width`/`height` on images (CLS), 16:9 covers, mobile-first, no pop-ups/interstitials.
5. **Privacy** — no tracking cookies, no third-party ad/analytics scripts, fonts self-hosted (aapka IP kisi Google Fonts server par nahi jaata). Privacy policy me DPDP Act 2023 + GDPR rights likhe hain.
6. **Accessibility** — skip link, semantic headings, `aria-label` nav/rail, focus-visible outlines, alt text field CMS me.
7. **Content signals** — Cloudflare ka managed `robots.txt` block (search=yes, ai-train=no) bhi serve ho raha hai; hamara apna block uske baad aata hai.

## 5. Structure

```
src/
  content/posts/*.md        # articles (CMS yahan likhta hai)
  content.config.ts         # frontmatter schema (slug field included)
  data/posts.ts             # getPosts(), slugify(), url builder
  data/authors.ts           # bylines + author page data
  lib/site.ts               # site constants
  lib/taxonomy.ts           # categories → slugs + SEO copy
  lib/seo.ts                # JSON-LD builders
  layouts/Base.astro        # <head> + SEO
  components/               # Header, Footer, PostCard, Cover, PageShell, CategoryFeed
  pages/
    index.astro
    [category]/index.astro  # /news/ /box-office/ /reviews/ /features/
    [category]/[slug].astro # article
    article/[slug].astro    # purane URL → redirect
    author/[slug].astro
    about, contact, editorial-policy, privacy-policy, terms, 404
    rss.xml.ts
public/
  fonts/                    # Fraunces + Inter woff2
  admin/                    # Sveltia CMS
  robots.txt, og-image.png, logo-badge-512.png, uploads/
```

## 6. Commands

```bash
npm install
npm run dev        # local: http://localhost:4321
npm run build      # dist/
npx wrangler deploy  # Worker "blog" par deploy
```

`wrangler.toml` ke `routes` (custom domains) **mat hatao**, warna site down ho jayegi.

## 7. Article publish karna (non-technical)

1. `https://apnabollywood.com/admin/` kholo → **Sign In Using Access Token** (GitHub PAT, repo `Gauravkth/blog`, Contents: Read & write).
2. **Articles → New Article**.
3. Headline likho → **URL slug khali chhodo** to headline se auto ban jayega.
4. Category chuno — isi se URL ka pehla part banta hai.
5. Excerpt (140–160 characters), Publish Date, chaho to Updated Date.
6. **Publish** → 1–2 minute me site par live.

Example: Headline `King Box Office Collection Day 1` + Category `Box Office`
→ `apnabollywood.com/box-office/king-box-office-collection-day-1/`

---

## 8. Measured performance (25 Dec 2026, live site)

| Metric | Pehle (v2) | Ab (v3.1) |
|---|---|---|
| Transfer (home, first visit) | 478 KB | **111 KB** |
| Requests | 7 | **5** |
| Logo asset | 296 KB PNG | **2.8 KB** (64w) / 6.4 KB (128w) |
| Fonts | 115 KB (unsubset) | **98 KB** (subset, latin only) |
| CSS | separate 6.5 KB request (render-blocking) | **inline** (0 render-blocking) |
| JS framework | none | none (sirf ~40 lines inline: theme, progress, copy) |
| LCP (desktop) | — | **0.49 s** |
| LCP (mobile, 4G + 4× CPU) | — | **0.57 s** |
| CLS | — | **0.00 – 0.02** |
| TTFB | — | **~65 ms** (Cloudflare CDN, HIT) |

Lighthouse (desktop, latest run): **Performance 96 · Accessibility 100 · Best Practices 100 · SEO 92**
SEO ka ekmatra flag: Cloudflare khud `robots.txt` me `Content-Signal:` line inject karta hai — Google usko ignore karta hai, Lighthouse sirf use "unknown directive" bolta hai.

### Kya badla (perf ke liye)
- Logo 296 KB → 2.8 KB (64w) + `srcset` 128w (retina).
- Fonts subset (Latin-1 + punctuation) — Inter 47→33 KB, Fraunces 66→63 KB.
- `build.inlineStylesheets: 'always'` — CSS inline, koi render-blocking request nahi.
- `public/_headers` — fonts/`_astro` assets par `immutable, max-age=1y`; PNG 180 din; HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`; `/admin/*` par `X-Robots-Tag: noindex`.
- Decorative cover links `aria-hidden` (a11y 100), footer headings `h2`, muted text contrast 5.5:1.

> **Note:** Cloudflare apne aap ~10 KB ka RUM beacon (`beacon.min.js`) inject karta hai. Isse TBT thoda badhta hai — Cloudflare dashboard → **Web Analytics** se off ho sakta hai (chaho to).
