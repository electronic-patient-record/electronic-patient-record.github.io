// Which Lily themes this site offers. One rule for the picker's list (themes.ts), the files copied into the site
// (scripts/copy-themes.mjs) and the check on the build (scripts/check-site.mjs).
//
// Government and health service themes are left out: this is an independent project that is not for clinical use, and it
// must not look endorsed. The maintainer asked for two exceptions on 2026-12-18, "NHS Wales DHCW Light" and "NHS Wales
// DHCW Dark". A visitor has to choose one: neither is ever the default.

/** The public-body themes offered all the same. */
export const EXCEPTIONS = [
	'united-kingdom-national-health-service-wales-dhcw-design-system',
	'united-kingdom-national-health-service-wales-dhcw-design-system-dark'
];

// Lily names a public body's theme by its country or union first. A new country has to be added here.
const PUBLIC_BODY =
	/^(argentina|australia|brazil|canada|european-union|italy|japan|singapore|united-arab-emirates|united-kingdom|united-nations|united-states)(-|$)/;

/** @param {string} slug */
export const offered = (slug) => EXCEPTIONS.includes(slug) || !PUBLIC_BODY.test(slug);
