import { SITE_URL } from '#lib/site.ts';
import { DEFAULT_LOCALE, LOCALES } from '#lib/locales.ts';
import { forLocale, peers } from '#lib/server/content.ts';

// Google allows 50,000 URLs and 50 MB (uncompressed) a sitemap file; scripts/check-site.mjs checks both.
export const MAX_URLS = 50_000;
export const MAX_BYTES = 50 * 1024 * 1024;

const xml = (body: string, root: string, ns = '') =>
	new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<${root} xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${ns}>\n${body}\n</${root}>\n`, {
		headers: { 'content-type': 'application/xml' }
	});

const abs = (href: string) => `${SITE_URL}${encodeURI(href)}`;

/** The name of a locale's sitemap file: the locale is in the name, so each file says what it covers. */
export const sitemapName = (locale: string) => `sitemap-${locale}.xml`;

/** The top-level sitemap: an index of one sitemap file per locale. */
export function sitemapIndex(): Response {
	const entries = LOCALES.map((l) => `\t<sitemap><loc>${SITE_URL}/${sitemapName(l)}</loc></sitemap>`);
	return xml(entries.join('\n'), 'sitemapindex');
}

/**
 * One locale's sitemap. Every URL lists itself and its peer in every other locale as hreflang
 * alternates (found by `.locale-peer-id`), and the English page as `x-default`, so the links stay complete.
 */
export function localeSitemap(locale: string): Response {
	const home = DEFAULT_LOCALE === locale ? [{ href: '/', peers: peersOfHome() }] : [];
	const pages = forLocale(locale)
		.filter((p) => p.name !== 'search')
		.map((p) => ({ href: p.href, peers: peers(p) }));
	const urls = [...home, ...pages].map(({ href, peers: alt }) => {
		const links = Object.entries(alt)
			.sort(([a], [b]) => a.localeCompare(b))
			.map(([code, h]) => `\n\t\t<xhtml:link rel="alternate" hreflang="${code}" href="${abs(h)}"/>`);
		const def = alt[DEFAULT_LOCALE];
		if (def) links.push(`\n\t\t<xhtml:link rel="alternate" hreflang="x-default" href="${abs(def)}"/>`);
		return `\t<url>\n\t\t<loc>${abs(href)}</loc>${links.join('')}\n\t</url>`;
	});
	return xml(urls.join('\n'), 'urlset', ' xmlns:xhtml="http://www.w3.org/1999/xhtml"');
}

function peersOfHome(): Record<string, string> {
	const home = forLocale(DEFAULT_LOCALE).find((p) => p.slug === '');
	return home ? peers(home) : {};
}
