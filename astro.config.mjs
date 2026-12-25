import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://apnabollywood.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  integrations: [
    sitemap({
      // Purane /article/ redirect pages aur 404 ko sitemap me nahi daalte
      filter: (page) => !page.includes('/article/') && !page.endsWith('/404/'),
      serialize(item) {
        const segments = new URL(item.url).pathname.split('/').filter(Boolean);
        const staticPage = ['about', 'contact', 'privacy-policy', 'terms', 'editorial-policy', 'author'];
        item.lastmod = new Date().toISOString();
        if (segments.length === 0) {
          item.priority = 1.0;
          item.changefreq = 'daily';
        } else if (segments.length === 2) {
          item.priority = 0.9;
          item.changefreq = 'weekly'; // article
        } else if (staticPage.includes(segments[0])) {
          item.priority = 0.4;
          item.changefreq = 'monthly';
        } else {
          item.priority = 0.8;
          item.changefreq = 'daily'; // category page
        }
        return item;
      },
    }),
  ],
});
