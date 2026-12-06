import { watch } from "vue";
import { createI18n } from "vue-i18n";

import en from "locale/en.json";

export type Locale = typeof en;

export const DEFAULT_LOCALE = "en";

/**
 * localStorage is shared by all apps on mutsuntsai.github.io,
 * so the key must be prefixed.
 * The language setting is stored separately from the other settings,
 * so that it can be read before the app initializes.
 */
export const LOCALE_KEY = "fen-tool:locale";

type Loader = () => Promise<{ default: Locale }>;

/**
 * Loaders of the supported locales other than the default one.
 *
 * Only the default locale is bundled,
 * as it is the one used for the static HTML and the hydration.
 * The others are loaded on demand, each in a separate chunk
 * (excluded from precache).
 */
const loaders: Record<string, Loader> = {
	"cs": () => import(/* webpackChunkName: "locale-cs" */ "locale/cs.json"),
	"de": () => import(/* webpackChunkName: "locale-de" */ "locale/de.json"),
	"es": () => import(/* webpackChunkName: "locale-es" */ "locale/es.json"),
	"fr": () => import(/* webpackChunkName: "locale-fr" */ "locale/fr.json"),
	"it": () => import(/* webpackChunkName: "locale-it" */ "locale/it.json"),
	"ja": () => import(/* webpackChunkName: "locale-ja" */ "locale/ja.json"),
	"pl": () => import(/* webpackChunkName: "locale-pl" */ "locale/pl.json"),
	"pt-br": () => import(/* webpackChunkName: "locale-pt-br" */ "locale/pt-BR.json"),
	"pt-pt": () => import(/* webpackChunkName: "locale-pt-pt" */ "locale/pt-PT.json"),
	"ru": () => import(/* webpackChunkName: "locale-ru" */ "locale/ru.json"),
	"tr": () => import(/* webpackChunkName: "locale-tr" */ "locale/tr.json"),
};

/** All the supported locales. */
export const locales = [DEFAULT_LOCALE, ...Object.keys(loaders)];

/**
 * The native names and flags of the supported locales, for the language menu.
 * These are duplicated here (instead of read from the locale files),
 * so that the menu can be shown without loading all the locales.
 */
export const localeInfo: Record<string, { name: string, emoji: string }> = {
	"en": { name: "English", emoji: "🇺🇸" },
	"cs": { name: "Čeština", emoji: "🇨🇿" },
	"de": { name: "Deutsch", emoji: "🇩🇪" },
	"es": { name: "Español", emoji: "🇪🇸" },
	"fr": { name: "Français", emoji: "🇫🇷" },
	"it": { name: "Italiano", emoji: "🇮🇹" },
	"ja": { name: "日本語", emoji: "🇯🇵" },
	"pl": { name: "Polski", emoji: "🇵🇱" },
	"pt-br": { name: "Português (Brasil)", emoji: "🇧🇷" },
	"pt-pt": { name: "Português (Portugal)", emoji: "🇵🇹" },
	"ru": { name: "Русский", emoji: "🇷🇺" },
	"tr": { name: "Türkçe", emoji: "🇹🇷" },
};

export const i18n = createI18n<[Locale], string, false>({
	legacy: false,
	locale: DEFAULT_LOCALE,
	fallbackLocale: DEFAULT_LOCALE,
	messages: { [DEFAULT_LOCALE]: en },
	silentFallbackWarn: true,
	// Messages such as "<img>" are only rendered as text.
	warnHtmlMessage: false,
});

/** Translation function for use outside components. */
export const t = i18n.global.t;

const REPO_URL = "https://github.com/MuTsunTsai/fen-tool";

/**
 * Gets the file name of the README of a locale,
 * such as `README.pt-BR.md` (region subtags are in upper case).
 */
export function getReadmeFile(loc: string): string {
	if(loc == DEFAULT_LOCALE) return "README.md";
	const code = loc.replace(/-(\w+)$/, (_, region: string) => "-" + region.toUpperCase());
	return `README.${code}.md`;
}

/** Gets the URL of the README in the given locale on GitHub. */
export function getReadmeUrl(loc: string): string {
	if(loc == DEFAULT_LOCALE) return REPO_URL;
	return `${REPO_URL}/blob/main/${getReadmeFile(loc)}`;
}

const loading = new Map<string, Promise<void>>();

/** Loads a supported locale (only once). */
function loadLocale(loc: string): Promise<void> {
	if(i18n.global.availableLocales.includes(loc)) return Promise.resolve();
	let promise = loading.get(loc);
	if(!promise) {
		promise = loaders[loc]()
			.then(m => i18n.global.setLocaleMessage(loc, m.default));
		loading.set(loc, promise);
	}
	return promise;
}

/**
 * Normalizes the language codes returned by browsers
 * into a supported locale, if possible.
 * @see https://datatracker.ietf.org/doc/html/rfc5646
 */
export function findLocale(lang: string): string | undefined {
	const l = lang.replace(/_/g, "-").toLowerCase();
	if(locales.includes(l)) return l;
	const [primary] = l.split("-");
	// Generic Portuguese defaults to Brazilian Portuguese, the most common
	// variant; other regions (Angola, Mozambique, etc.) follow the European
	// standard.
	if(primary == "pt") return l == "pt" ? "pt-br" : "pt-pt";
	if(locales.includes(primary)) return primary;
	return undefined;
}

/** Detects the preferred locale from the browser settings. */
export function detectLocale(languages: readonly string[]): string {
	for(const lang of languages) {
		const loc = findLocale(lang);
		if(loc) return loc;
	}
	return DEFAULT_LOCALE;
}

function getSavedLocale(): string | null {
	try {
		const saved = localStorage.getItem(LOCALE_KEY);
		return saved && locales.includes(saved) ? saved : null;
	} catch {
		return null;
	}
}

/**
 * Sets the locale actually in use as a GA user property.
 * It only takes effect on the events sent after this.
 */
function reportLocale(): void {
	gtag("set", "user_properties", { app_locale: i18n.global.locale.value });
}

/**
 * Switches the locale.
 * @param save Whether to persist it as the user's setting,
 * which means the user is the one making the change.
 */
export async function setLocale(loc: string, save = true): Promise<void> {
	if(!locales.includes(loc)) return;
	if(save) {
		try {
			localStorage.setItem(LOCALE_KEY, loc);
		} catch {
			// Ignore unavailable storage
		}
	}
	try {
		await loadLocale(loc);
	} catch {
		// Keep the current locale if the locale file fails to load
		// (e.g. offline)
		return;
	}
	i18n.global.locale.value = loc;
	reportLocale();
	if(save) gtag("event", "fen_locale_change");
}

/**
 * The locale to be used on startup;
 * this also starts loading it as early as possible.
 */
const savedLocale = getSavedLocale();
const initialLocale = savedLocale ??
	detectLocale(navigator.languages ?? [navigator.language]);
if(initialLocale != DEFAULT_LOCALE) {
	loadLocale(initialLocale).catch(() => { /* handled in setLocale */ });
}

/**
 * Settles the locale. This is called after the hydration
 * (which is done in the default locale) to prevent hydration mismatches.
 */
export function initLocale(): void {
	watch(
		i18n.global.locale,
		loc => document.documentElement.lang = loc,
		{ immediate: true }
	);

	// Sync the setting across instances (e.g. the split window)
	addEventListener("storage", e => {
		if(e.key == LOCALE_KEY && e.newValue) setLocale(e.newValue, false);
	});

	setLocale(initialLocale, false).then(() => {
		// Also needed if the locale fails to load
		reportLocale();
		// A user property alone sends nothing, so an event is needed.
		// The "page_view" event is sent before the locale is settled.
		gtag("event", "fen_locale", { locale_source: savedLocale ? "saved" : "auto" });
	});
}
