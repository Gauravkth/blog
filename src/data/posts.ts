import { getCollection, type CollectionEntry } from 'astro:content';
import { categoryByName, categorySlug, type CategoryName } from '../lib/taxonomy';
import { authorSlugOf } from './authors';

export type Post = {
  slug: string;
  url: string;
  title: string;
  seoTitle?: string;
  description: string;
  category: CategoryName;
  categorySlug: string;
  categoryUrl: string;
  schemaType: 'NewsArticle' | 'BlogPosting';
  publishedAt: string;
  updatedAt?: string;
  author: string;
  authorSlug: string;
  authorUrl: string;
  featuredImage?: string;
  imageAlt?: string;
  tags: string[];
  wordCount: number;
  readingTime: number;
  entry: CollectionEntry<'posts'>;
};

/** Title / filename se clean, lowercase, hyphenated URL slug. */
export function slugify(input: string): string {
  return input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/['’"“”]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-')
    .slice(0, 80)
    .replace(/-+$/g, '');
}

/** All published posts, newest first. Drafts sirf dev me dikhte hain. */
export async function getPosts(): Promise<Post[]> {
  const entries = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return entries
    .map((entry) => {
      const cat = categoryByName(entry.data.category);
      const slug = slugify(entry.data.slug || entry.id || entry.data.title) || 'story';
      const body = (entry.body || '').trim();
      const wordCount = body ? body.split(/\s+/).length : 0;
      const authorSlug = authorSlugOf(entry.data.author);
      return {
        slug,
        url: `/${cat.slug}/${slug}/`,
        title: entry.data.title,
        seoTitle: entry.data.seoTitle,
        description: entry.data.description,
        category: cat.name,
        categorySlug: cat.slug,
        categoryUrl: `/${cat.slug}/`,
        schemaType: cat.schemaType,
        publishedAt: entry.data.publishedAt.toISOString(),
        updatedAt: entry.data.updatedAt?.toISOString(),
        author: entry.data.author,
        authorSlug,
        authorUrl: `/author/${authorSlug}/`,
        featuredImage: entry.data.featuredImage,
        imageAlt: entry.data.imageAlt,
        tags: entry.data.tags,
        wordCount,
        readingTime: Math.max(2, Math.round(wordCount / 200)),
        entry,
      };
    })
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
}

export const postUrl = (post: { category: string; slug: string }) =>
  `/${categorySlug(post.category)}/${post.slug}/`;
