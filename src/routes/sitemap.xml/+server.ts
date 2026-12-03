import { sitemapIndex } from '#lib/server/sitemap.ts';

export const prerender = true;
export const GET = () => sitemapIndex();
