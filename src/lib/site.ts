/**
 * Site-wide constants — single source of truth for SEO, schema aur branding.
 * Ek jagah badlo, poore site par apply ho jayega.
 */
export const SITE = {
  name: 'Apna Bollywood',
  shortName: 'ApnaBollywood',
  url: 'https://apnabollywood.com',
  description:
    'Bollywood news, box office collection numbers, honest movie reviews and film culture — written for readers who want the story, not the noise.',
  inLanguage: 'en-IN',
  locale: 'en_IN',
  email: 'hello@apnabollywood.com',
  logo512: '/logo-badge-512.png',
  ogImage: '/og-image.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  founder: 'Apna Bollywood Editorial Desk',
  /** Social profiles — sirf real handles daalein. Khali array = schema me sameAs nahi jayega. */
  sameAs: [] as string[],
  /** Twitter/X handle (bina @). Khali rakha to twitter:site meta nahi aayega. */
  twitterHandle: '',
};

export const abs = (path: string) => new URL(path, SITE.url).toString();

export const OG_DEFAULT = {
  url: abs(SITE.ogImage),
  width: SITE.ogImageWidth,
  height: SITE.ogImageHeight,
  alt: `${SITE.name} — Bollywood news, box office aur reviews`,
};
