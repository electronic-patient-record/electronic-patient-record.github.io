# Locales

Follows `rules/locales-for-global-sharing-with-svelte` in the sixarm ai-agents-tips repository.

| Code | Language | Status |
|---|---|---|
| `en-001` | English (World), the source text, in British spelling | Source |
| `en-gb`, `en-us` | English (Great Britain, United States) | Copies of `en-001`; `en-us` in American spelling |
| `cy-gb`, `cy-001`, `cy-ar` | Welsh | **Machine-written, not reviewed by a speaker** |
| `zh-cn`, `zh-001`, `zh-tw` | Mandarin; Simplified Chinese, and Traditional for `zh-tw` | **Machine-written, not reviewed by a speaker** |
| `ar-001`, `ar-eg`, `ar-dz` | Arabic, Modern Standard, right to left | **Machine-written, not reviewed by a speaker** |
| `hi-in`, `hi-001`, `hi-np` | Hindi | **Machine-written, not reviewed by a speaker** |
| `es-es`, `es-mx`, `es-001` | Spanish | **Machine-written, not reviewed by a speaker** |
| `fr-fr`, `fr-ca`, `fr-001` | French | **Machine-written, not reviewed by a speaker** |
| `de-de`, `de-at`, `de-001` | German | **Machine-written, not reviewed by a speaker** |
| `pt-br`, `pt-pt`, `pt-001` | Portuguese | **Machine-written, not reviewed by a speaker** |
| `ru-ru`, `ru-by`, `ru-001` | Russian | **Machine-written, not reviewed by a speaker** |
| `bn-bd`, `bn-in`, `bn-001` | Bengali | **Machine-written, not reviewed by a speaker** |
| `id-id`, `id-my`, `id-001` | Indonesian | **Machine-written, not reviewed by a speaker** |
| `ja-jp`, `ja-001`; `ko-kr`, `ko-001`; `sw-tz`, `sw-001`; `sv-se`, `sv-001`; `nl-nl`, `nl-001`; `vi-vn`, `vi-001`; `it-it`, `it-001` | Japanese, Korean, Swahili, Swedish, Dutch, Vietnamese, Italian | **Machine-written, not reviewed by a speaker** |
| `ur-001`, `da-001` | Urdu (right to left), Danish | **Machine-written, not reviewed by a speaker** |

Each `-001` locale is a copy of its regional base (`es-001` of `es-es`, `pt-001` of `pt-br`, and so on). Variants such as `es-mx` and `pt-pt` copy the base with light edits.

Each machine-written locale says so in its own language, in the banner on every page, and says the English is authoritative.
Remove that only with a named speaker's review. Never claim a translation is reviewed.

## Structure

- `locales/<code>/index.md`: the home page. First the `# headline`, then the subheadline, then the introduction, then `## ` sections.
- `locales/<code>/topics/<slug>/index.md`: a topic. Slugs are per locale, in the locale's own script. Comparison pages are
  `topics/<compare-slug>/<vendor>/`; a brand name is a proper noun and stays as it is.
- Beside every `index.md`: `.locale-peer-id` (32 lowercase hex and a newline, byte-identical across a topic's versions),
  `README.md` (a symlink to `index.md`), and for a topic `.topic` (its stable name for navigation).
- UI chrome is in `src/lib/i18n.ts`. The wordmark is translated. Labels are in `src/lib/locales.ts`.

In Markdown, `](@/slug/)` links within the locale. A page in another locale is found by peer id, never by slug, and nothing may
assume a slug is ASCII.

## Addresses

- `/` is the English home. `/locales/<code>/` is each locale's home, `/locales/<code>/<slug>/` a topic.
- `/<code>/` redirects to `/locales/<code>/`.
- English comparisons are at `/compare/` and `/compare/<vendor>/`. Others are at `/locales/<code>/<compare-slug>/<vendor>/`.
- `/sitemap.xml` is an index of one sitemap per locale, built with the site. Each locale's file is `/sitemap-<code>.xml`, also served at `/locales/<code>/sitemap.xml` and `/<code>/sitemap.xml`. Every URL carries `hreflang` alternates for its peer in every locale and `x-default`; each file is checked to stay under 50,000 URLs and 50 MB. Every page also has `<link rel="alternate" hreflang>` in its head.

The locale picker keeps you on the same page in the other language, through peer ids. The language comes from the URL and is
set in `<html lang>` at prerender, so a page is right without JavaScript and for a crawler.

## Adding or changing content

Change the text in every language's regional base, then copy it to the `-001` locale.
`scripts/check-site.mjs` fails on a copy that differs, a peer missing from a locale, or a bad peer id. Keep proper nouns
unconverted.

## Right to left

Arabic and Urdu set `dir="rtl"` from the locale, in the prerendered HTML and on a move between locales in the browser. Layout uses logical properties (`margin-inline`, `padding-inline`, `text-align: start`). Code blocks stay left to right.

## Not done

The documents the site links to in the source repository are English only.
