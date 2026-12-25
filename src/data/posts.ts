import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: 'News' | 'Box Office' | 'Reviews' | 'Features';
  publishedAt: string;
  updatedAt?: string;
  author: string;
  featuredImage?: string;
  imageAlt?: string;
  tags: string[];
  entry: CollectionEntry<'posts'>;
};

/** All published posts, newest first. Drafts are hidden in production. */
export async function getPosts(): Promise<Post[]> {
  const entries = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return entries
    .map((entry) => ({
      slug: entry.id,
      title: entry.data.title,
      description: entry.data.description,
      category: entry.data.category,
      publishedAt: entry.data.publishedAt.toISOString(),
      updatedAt: entry.data.updatedAt?.toISOString(),
      author: entry.data.author,
      featuredImage: entry.data.featuredImage,
      imageAlt: entry.data.imageAlt,
      tags: entry.data.tags,
      entry,
    }))
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
}
