/**
 * Schema.org (JSON-LD) builders — Google ke structured data guidelines ke mutabik.
 * Sirf wahi data daala jaata hai jo page par asli me maujood hai (koi fake rating/FAQ nahi).
 */
import { SITE, abs } from './site';
import type { Post } from '../data/posts';
import type { Author } from '../data/authors';

type Node = Record<string, any>;

const ORG_ID = abs('/#organization');
const SITE_ID = abs('/#website');

export const organizationNode = (): Node => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE.name,
  alternateName: SITE.shortName,
  url: abs('/'),
  description: SITE.description,
  email: SITE.email,
  logo: {
    '@type': 'ImageObject',
    '@id': abs('/#logo'),
    url: abs(SITE.logo512),
    contentUrl: abs(SITE.logo512),
    width: 512,
    height: 512,
    caption: SITE.name,
  },
  image: { '@id': abs('/#logo') },
  ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
});

export const websiteNode = (): Node => ({
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: abs('/'),
  name: SITE.name,
  description: SITE.description,
  publisher: { '@id': ORG_ID },
  inLanguage: SITE.inLanguage,
});

export const personNode = (author: Author): Node => ({
  '@type': 'Person',
  '@id': abs(`/author/${author.slug}/#person`),
  name: author.name,
  url: abs(`/author/${author.slug}/`),
  jobTitle: author.role,
  description: author.bio,
  worksFor: { '@id': ORG_ID },
  ...(author.avatar ? { image: abs(author.avatar) } : {}),
  ...(author.sameAs?.length ? { sameAs: author.sameAs } : {}),
});

export const breadcrumbNode = (items: { name: string; url: string }[]): Node => ({
  '@type': 'BreadcrumbList',
  '@id': abs(items[items.length - 1].url + '#breadcrumb'),
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: abs(item.url),
  })),
});

export const itemListNode = (name: string, posts: Post[]): Node => ({
  '@type': 'ItemList',
  name,
  numberOfItems: posts.length,
  itemListElement: posts.map((post, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    url: abs(post.url),
    name: post.title,
  })),
});

export const articleNode = (post: Post, opts: { canonical: string; author: Author; imageUrl?: string }): Node => {
  const { canonical, author, imageUrl } = opts;
  const modified = post.updatedAt || post.publishedAt;
  return {
    '@type': post.schemaType,
    '@id': `${canonical}#article`,
    isPartOf: { '@id': SITE_ID },
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    headline: post.title.slice(0, 110),
    name: post.title,
    description: post.description,
    url: canonical,
    datePublished: post.publishedAt,
    dateModified: modified,
    articleSection: post.category,
    ...(post.tags.length ? { keywords: post.tags.join(', ') } : {}),
    inLanguage: SITE.inLanguage,
    isAccessibleForFree: true,
    wordCount: post.wordCount,
    author: { '@type': 'Person', '@id': abs(post.authorUrl + '#person'), name: author.name, url: abs(post.authorUrl) },
    publisher: { '@id': ORG_ID },
    ...(imageUrl
      ? {
          image: {
            '@type': 'ImageObject',
            url: imageUrl,
            width: SITE.ogImageWidth,
            height: SITE.ogImageHeight,
            caption: post.imageAlt || post.title,
          },
          thumbnailUrl: imageUrl,
        }
      : {}),
  };
};

export const collectionPageNode = (opts: {
  canonical: string;
  name: string;
  description: string;
  posts: Post[];
}): Node => ({
  '@type': 'CollectionPage',
  '@id': `${opts.canonical}#collection`,
  url: opts.canonical,
  name: opts.name,
  description: opts.description,
  isPartOf: { '@id': SITE_ID },
  inLanguage: SITE.inLanguage,
  mainEntity: itemListNode(opts.name, opts.posts),
});

export const webPageNode = (opts: { canonical: string; name: string; description: string }): Node => ({
  '@type': 'WebPage',
  '@id': `${opts.canonical}#webpage`,
  url: opts.canonical,
  name: opts.name,
  description: opts.description,
  isPartOf: { '@id': SITE_ID },
  inLanguage: SITE.inLanguage,
  publisher: { '@id': ORG_ID },
});

export const graph = (nodes: (Node | null | undefined | false)[]): Node => ({
  '@context': 'https://schema.org',
  '@graph': nodes.filter(Boolean) as Node[],
});
