import { slugify } from './posts';

/** Authors — E-E-A-T ke liye bylines, author page aur Person schema. */
export type Author = {
  name: string;
  slug: string;
  role: string;
  bio: string;
  avatar?: string;
  sameAs?: string[];
};

export const DEFAULT_AUTHOR: Author = {
  name: 'Apna Bollywood',
  slug: 'apna-bollywood',
  role: 'Editorial Desk',
  bio: 'Apna Bollywood editorial desk Hindi cinema par likhta hai — box office numbers, reviews, casting news aur film culture. Har figure source se verify hota hai.',
  avatar: '/logo-avatar.png',
  sameAs: [],
};

export const AUTHORS: Author[] = [DEFAULT_AUTHOR];

export const authorSlugOf = (name: string): string => {
  const known = AUTHORS.find((a) => a.name.toLowerCase() === name.toLowerCase())?.slug;
  return known ?? (slugify(name) || 'apna-bollywood');
};

export const getAuthor = (name: string): Author =>
  AUTHORS.find((a) => a.name.toLowerCase() === name.toLowerCase()) ?? {
    ...DEFAULT_AUTHOR,
    name: name || DEFAULT_AUTHOR.name,
    slug: authorSlugOf(name),
  };
