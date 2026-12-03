// Checks on the built site. Run after `vite build` (see `pnpm test`).
import { existsSync, lstatSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';

const walk = (dir) =>
	readdirSync(dir).flatMap((name) => {
		const path = join(dir, name);
		return statSync(path).isDirectory() ? walk(path) : [path];
	});

const problems = [];
const files = walk('build');
const pages = files.filter((f) => f.endsWith('.html'));
const titles = new Map();

// A -001 locale is a copy of its regional base; a variant may share a page's title with its base.
const BASES = { 'cy-001': 'cy-gb', 'zh-001': 'zh-cn', 'hi-001': 'hi-in', 'es-001': 'es-es', 'fr-001': 'fr-fr', 'ru-001': 'ru-ru', 'bn-001': 'bn-bd', 'id-001': 'id-id', 'ja-001': 'ja-jp', 'ko-001': 'ko-kr', 'sw-001': 'sw-tz', 'sv-001': 'sv-se', 'nl-001': 'nl-nl', 'vi-001': 'vi-vn', 'de-001': 'de-de', 'pt-001': 'pt-br', 'it-001': 'it-it' };
const COPIES = BASES;
const SAME_TEXT = new Set(['en-us', 'en-gb', 'zh-tw', 'hi-np', 'cy-ar', 'ar-dz', 'es-mx', 'fr-ca', 'ru-by', 'bn-in', 'id-my', 'de-at', 'pt-pt']);
// The clinical-use sentence (the second sentence of `notice`) of every language that has a pack in src/lib/ui/.
const escapeRe = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const PACK_NOTICES = readdirSync('src/lib/ui').map((f) => JSON.parse(readFileSync(join('src/lib/ui', f), 'utf8')).notice.split(/[.。।۔]/)[1].trim());
const NOTICE = new RegExp(['not for clinical use', 'nid at ddefnydd clinigol', '不得用于临床', 'ليس للاستخدام السريري', 'नैदानिक उपयोग के लिए नहीं', ...PACK_NOTICES.map(escapeRe)].join('|'), 'i');
for (const page of pages) {
	const html = readFileSync(page, 'utf8');
	if (!NOTICE.test(html)) problems.push(`${page}: no clinical-use notice`);
	if (!/id="content"/.test(html)) problems.push(`${page}: no #content target for the skip link`);
	const title = html.match(/<title>(.*?)<\/title>/)?.[1];
	if (!title) problems.push(`${page}: no title`);
	const locale = page.match(/locales\/([^/]+)/)?.[1];
	const copy = !!locale && (locale.endsWith('-001') || locale in COPIES || SAME_TEXT.has(locale));
	if (title && !copy && !page.includes('compare/') && page !== 'build/index.html') {
		if (titles.has(title) && !/en-001/.test(titles.get(title))) problems.push(`${page}: same title as ${titles.get(title)}`);
		titles.set(title, page);
	}
	if (html.includes('%epr.lang%') || html.includes('%epr.dir%')) problems.push(`${page}: language placeholder left in`);
	if (!html.includes(`dir="${/\/(ar|ur)-/.test(page) ? 'rtl' : 'ltr'}"`)) problems.push(`${page}: wrong text direction`);
	if (locale && !html.match(new RegExp(`<html lang="${locale}"`, 'i'))) problems.push(`${page}: wrong html lang`);
	for (const [, href] of html.matchAll(/href="(\/[^"#?]*)/g)) {
		if (href.startsWith('//')) continue;
		const target = join('build', decodeURI(href));
		const found = href.endsWith('/') ? existsSync(join(target, 'index.html')) : existsSync(target);
		if (!found) problems.push(`${page}: broken internal link ${href}`);
	}
}

// The locales rule: rules/locales-for-global-sharing-with-svelte in sixarm/ai-agents-tips.
const hex = /^[0-9a-f]{32}\n$/;
const ids = new Map();
for (const code of readdirSync('locales')) {
	const dirs = walk(join('locales', code)).filter((f) => f.endsWith('index.md')).map(dirname);
	for (const dir of dirs) {
		const id = join(dir, '.locale-peer-id');
		if (!existsSync(id)) { problems.push(`${dir}: no .locale-peer-id`); continue; }
		const value = readFileSync(id, 'utf8');
		if (!hex.test(value)) problems.push(`${id}: not 32 lowercase hex and a newline`);
		if (!lstatSync(join(dir, 'README.md')).isSymbolicLink()) problems.push(`${dir}: README.md is not a symlink`);
		ids.set(value, (ids.get(value) ?? 0) + 1);
	}
	if (!existsSync(join('build/locales', code, 'sitemap.xml'))) problems.push(`${code}: no sitemap.xml`);
}
const total = readdirSync('locales').length;
for (const [id, count] of ids) if (count !== total) problems.push(`peer ${id.trim()}: in ${count} of ${total} locales`);
for (const [b, a] of Object.entries(BASES)) {
	if (!existsSync(join('locales', b))) continue;
	for (const file of walk(join('locales', a)).filter((f) => f.endsWith('index.md'))) {
		const other = file.replace(a, b);
		if (!existsSync(other) || readFileSync(file, 'utf8') !== readFileSync(other, 'utf8')) problems.push(`${other}: differs from ${file}`);
	}
}
if (!existsSync('build/sitemap.xml')) problems.push('no sitemap.xml');
// Sitemaps: the top-level file indexes one file per locale, named for the locale, within Google's limits.
{
	const index = existsSync('build/sitemap.xml') ? readFileSync('build/sitemap.xml', 'utf8') : '';
	if (!index.includes('<sitemapindex')) problems.push('sitemap.xml is not a sitemap index');
	const codes = readdirSync('locales');
	for (const code of codes) {
		const name = `sitemap-${code}.xml`;
		if (!index.includes(`/${name}</loc>`)) problems.push(`sitemap.xml does not list ${name}`);
		for (const file of [`build/${name}`, `build/locales/${code}/sitemap.xml`, `build/${code}/sitemap.xml`]) {
			if (!existsSync(file)) { problems.push(`${file}: missing`); continue; }
			const body = readFileSync(file, 'utf8');
			if (Buffer.byteLength(body) > 50 * 1024 * 1024) problems.push(`${file}: over 50 MB`);
			const count = (body.match(/<url>/g) ?? []).length;
			if (count > 50000) problems.push(`${file}: over 50,000 URLs`);
			// hreflang stays complete: every URL names itself and its peer in every locale, plus x-default.
			const expected = codes.length + 1;
			for (const block of body.split('<url>').slice(1)) {
				const n = (block.match(/hreflang=/g) ?? []).length;
				if (n !== expected) { problems.push(`${file}: a URL has ${n} hreflang links, not ${expected}: ${block.match(/<loc>(.*?)<\/loc>/)?.[1]}`); break; }
			}
		}
	}
}
else {
	const index = readFileSync('build/sitemap.xml', 'utf8');
	if (!index.includes('<sitemapindex')) problems.push('sitemap.xml is not a sitemap index');
	for (const code of readdirSync('locales')) {
		if (!index.includes(`/locales/${code}/sitemap.xml`)) problems.push(`sitemap.xml does not list ${code}`);
		const file = join('build/locales', code, 'sitemap.xml');
		if (!existsSync(file)) continue;
		const xml = readFileSync(file, 'utf8');
		const urls = (xml.match(/<url>/g) ?? []).length;
		if (urls > 50000 || statSync(file).size > 50 * 1024 * 1024) problems.push(`${file}: over the sitemap limits`);
		const alternates = (xml.match(/hreflang="(?!x-default)/g) ?? []).length;
		if (alternates !== urls * total) problems.push(`${file}: hreflang links incomplete (${alternates} of ${urls * total})`);
	}
}
for (const vendor of ['epic', 'nervecentre']) {
	if (!existsSync(`build/compare/${vendor}/index.html`)) problems.push(`no /compare/${vendor}/`);
}

for (const file of files) {
	if (/national-health-service|government-digital-service|united-states-web-design/.test(file)) {
		problems.push(`${file}: a government or NHS theme must not ship`);
	}
}

// The clinical-use notice must reach the browser in every locale.
const scripts = files.filter((f) => f.endsWith('.js')).map((f) => readFileSync(f, 'utf8')).join('\n');
for (const notice of ['Nid at ddefnydd clinigol', '不得用于临床', 'ليس للاستخدام السريري', 'नैदानिक उपयोग के लिए नहीं', ...PACK_NOTICES]) {
	if (!scripts.includes(notice)) problems.push(`the notice "${notice}" is not in the built scripts`);
}

if (problems.length) {
	console.error(problems.join('\n'));
	process.exit(1);
}
console.log(`site ok: ${pages.length} pages, ${files.length} files`);
