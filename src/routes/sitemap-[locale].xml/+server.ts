import { localeSitemap } from '#lib/server/sitemap.ts';
import { LOCALES } from '#lib/locales.ts';

export const prerender = true;
export const entries = () => LOCALES.map((locale) => ({ locale }));
export const GET = ({ params }) => localeSitemap(params.locale);
