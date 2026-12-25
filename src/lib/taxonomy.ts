/**
 * Categories — URL slug, label, SEO copy aur schema type ek hi jagah.
 * URL structure: /{category-slug}/{post-slug}/
 * Example: https://apnabollywood.com/box-office/king-box-office-collection/
 */
export type CategoryName = 'News' | 'Box Office' | 'Reviews' | 'Features';

export type CategoryInfo = {
  name: CategoryName;
  slug: string;
  title: string;
  description: string;
  blurb: string;
  schemaType: 'NewsArticle' | 'BlogPosting';
};

export const CATEGORIES: Record<CategoryName, CategoryInfo> = {
  News: {
    name: 'News',
    slug: 'news',
    title: 'Bollywood News & Casting Updates',
    description:
      'Latest Bollywood news: casting updates, release date changes, trailer launches and industry announcements — verified and updated daily.',
    blurb: 'Casting coups, release date changes, trailer launches aur wahi announcements jo industry me aaj charcha me hain — sab ek jagah, bina clickbait.',
    schemaType: 'NewsArticle',
  },
  'Box Office': {
    name: 'Box Office',
    slug: 'box-office',
    title: 'Box Office Collection Reports',
    description:
      'Bollywood box office collection reports — day-wise earnings, opening weekend numbers, worldwide totals and verdicts, updated as figures come in.',
    blurb: 'Day-wise numbers, opening weekend, advance booking aur lifetime collections — sirf numbers aur unka context, hype nahi.',
    schemaType: 'NewsArticle',
  },
  Reviews: {
    name: 'Reviews',
    slug: 'reviews',
    title: 'Bollywood Movie Reviews',
    description:
      'Honest Bollywood movie reviews with story, performances, music and verdict — spoiler-light and written for people who actually watch the film.',
    blurb: 'Story, performances, music aur verdict — spoiler-light reviews, un logon se jo film khud dekh kar likhte hain.',
    schemaType: 'BlogPosting',
  },
  Features: {
    name: 'Features',
    slug: 'features',
    title: 'Film Features & Deep Dives',
    description:
      'Bollywood features and film culture — explainers, lists, industry deep dives and essays on Hindi cinema.',
    blurb: 'Explainers, lists aur long reads on Hindi cinema — headlines ke peeche ki kahani.',
    schemaType: 'BlogPosting',
  },
};

export const CATEGORY_LIST: CategoryInfo[] = Object.values(CATEGORIES);

export const categoryByName = (name: string): CategoryInfo =>
  CATEGORIES[name as CategoryName] ?? CATEGORIES.Features;

export const categorySlug = (name: string): string => categoryByName(name).slug;

export const categoryUrl = (name: string): string => `/${categorySlug(name)}/`;
