# Apna Bollywood — Astro + Cloudflare Pages

Ultra-light static starter for https://apnabollywood.com.

## Cloudflare Pages build settings
- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`
- Node version: 20 or newer

## Add a new article
Edit `src/data/posts.ts`, duplicate a post object, change its slug/title/description/category/date/body, and commit. Cloudflare Pages will rebuild automatically.

## Speed choices
- Static output only
- No database
- No client-side hydration
- System fonts
- Minimal CSS
- No third-party scripts by default
