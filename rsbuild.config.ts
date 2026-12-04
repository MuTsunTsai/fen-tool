
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { defineConfig } from "@rsbuild/core";
import { pluginVue } from "@rsbuild/plugin-vue";
import { pluginVueSSG } from "@mutsuntsai/rsbuild-plugin-vue-ssg";
import { pluginCheckSyntax } from "@rsbuild/plugin-check-syntax";
import { pluginAssetsRetry } from "@rsbuild/plugin-assets-retry";
import { InjectManifest } from "@aaroon/workbox-rspack-plugin";
import { pluginSass } from "@rsbuild/plugin-sass";
import { RsdoctorRspackPlugin } from "@rsdoctor/rspack-plugin";
import postcssPresetEnv from "postcss-preset-env";
import { createDescendantRegExp, makeTest } from "@mutsuntsai/rsbuild-utils";
import { createI18n } from "vue-i18n";

import en from "./src/locale/en.json";

const isProduction = process.env.NODE_ENV === "production";

const STOCKFISH_DIR = "lib/stockfish";

/** Sizes (in bytes) of the Stockfish files, for the download progress. */
const stockfishSizes = Object.fromEntries(readdirSync(STOCKFISH_DIR)
	.filter(file => !file.endsWith(".md"))
	.map(file => [file, statSync(join(STOCKFISH_DIR, file)).size]));
const useRsdoctor = false;
const inspectBuild = false;

/** The vue-i18n instance for SSG; the static HTML is rendered in English. */
const ssgI18n = createI18n({
	legacy: false,
	locale: "en",
	messages: { en },
	warnHtmlMessage: false,
});

export default defineConfig({
	dev: {
		progressBar: true,
	},
	resolve: {
		alias: {
			// This is needed, otherwise umd will be used,
			// causing vue compiler to be bundled.
			"vue-slicksort$": "./node_modules/vue-slicksort/dist/vue-slicksort.esm.js",
		},
	},
	source: {
		include: [/yaml/, /chess\.js/, /vue-i18n/, /@intlify/],
		entry: {
			"index": "./src/app/main.ts",
			"api/index": "./src/api/api.ts",
			"gen/index": "./src/gen/gen.ts",
			"sdk": {
				import: "./src/app/api/sdk.ts",
				html: false,
			},
			"popeye": {
				import: "./src/app/api/popeye.ts",
				html: false,
			},
		},
		define: {
			// __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: true,
			__VUE_I18N_FULL_INSTALL__: true,
			__VUE_I18N_LEGACY_API__: false,
			__INTLIFY_PROD_DEVTOOLS__: false,
			__STOCKFISH_SIZES__: JSON.stringify(stockfishSizes),
		},
		tsconfigPath: "./src/app/tsconfig.json",
	},
	html: {
		template: ({ entryName }) => ({
			"index": "./src/app/index.html",
			"api/index": "./src/api/index.html",
			"gen/index": "./src/gen/index.html",
		})[entryName],
	},
	server: {
		port: 3000,
		base: "/fen-tool",
		publicDir: {
			name: "src/public",
			copyOnBuild: true,
		},
		headers: {
			"Cross-Origin-Opener-Policy": "same-origin",
			"Cross-Origin-Embedder-Policy": "credentialless",
		},
	},
	performance: !isProduction ? undefined : {
		chunkSplit: {
			strategy: "custom",
			splitChunks: {
				chunks: chunk => !chunk.runtime?.has("popeye"),
				cacheGroups: {
					vue: {
						test: createDescendantRegExp("vue"),
						name: "vue",
						chunks: "all",
					},
					i18n: {
						// Other locales are loaded on demand.
						test: makeTest(createDescendantRegExp("vue-i18n"), /locale[\\/]en\.json$/),
						name: "vue-i18n",
						chunks: "all",
						priority: 1,
					},
					chess: {
						test: makeTest(/chess\.js/, /[\\/]modules[\\/]chess[\\/]/),
						name: "chess",
						chunks: "async",
					},
					olive: {
						test: makeTest(/yaml/, /olive\.ts$/),
						name: "olive",
						chunks: "async",
					},
				},
			},
		},
		preload: {
			type: "all-chunks",
			include: [/\.css$/],
		},
	},
	output: {
		cleanDistPath: isProduction,
		filename: {
			js(pathData) {
				if(pathData.runtime == "sdk") return "../../sdk.js";
				if(pathData.runtime == "popeye") return "../../popeye.js";
				return isProduction ? "[name].[contenthash:8].js" : "[name].js";
			},
		},
		copy: [
			{ from: STOCKFISH_DIR, to: "modules/stockfish", globOptions: { ignore: ["**/*.md"] } },
			{ from: "src/public/manifest.json", to: "." },
			{ from: "x*/*.png", to: "assets", context: "src/public/assets" },
			// Only precache the two most common resolution; see https://tinyurl.com/7rxv5f97
			{ from: "src/public/assets/icon/icon-32.png", to: "assets/icon" },
			{ from: "src/public/assets/icon/icon-192.png", to: "assets/icon" },
		],
		dataUriLimit: 100,
		legalComments: inspectBuild ? "inline" : "none",
		polyfill: "off",
		minify: !inspectBuild,
		distPath: {
			root: "docs",
		},
	},
	plugins: [
		pluginVue(),
		pluginVueSSG({
			entry: {
				index: "./src/vue/app.vue",
			},
			// The static HTML is rendered in English;
			// the locale is switched after hydration.
			appFactory: app => app.use(ssgI18n),
			jsdom(global) {
				global.matchMedia = () => ({ matches: false });
				global.HTMLCanvasElement.prototype.getContext = () => ({});
				global.addEventListener =
					global.window.addEventListener.bind(globalThis.window);
				global.__VUE_OPTIONS_API__ = true; // Slicksort needs this
				global.__VUE_PROD_DEVTOOLS__ = false;
			},
		}),
		pluginSass({
			sassLoaderOptions: {
				sassOptions: {
					silenceDeprecations: [
						"color-functions",
						"import",
						"global-builtin",
						"if-function",
					],
				},
			},
		}),
		pluginCheckSyntax({
			ecmaVersion: 2019,
			// Stockfish requires modern browsers anyway
			exclude: [/[\\/]stockfish[\\/]/],
		}),
		pluginAssetsRetry({
			addQuery: true,
			max: 2,
			test: url => !url.includes("gtag"),
		}),
	],
	tools: {
		bundlerChain: (chain, { CHAIN_ID }) => {
			// Since Rsbuild 2, Sass loaders live in the rule's oneOf branches;
			// "sass" is the main branch created by @rsbuild/plugin-sass.
			chain.module.rule(CHAIN_ID.RULE.SASS)
				.oneOf("sass")
				.use("bootstrap-loader")
				.after(CHAIN_ID.USE.CSS)
				.loader("./lib/bootstrap/loader.mjs");
		},
		postcss: (_, { addPlugins }) => {
			/**
			 * For the moment, although LightingCSS claims to handle vendor
			 * prefixes, the functionality seems less complete than
			 * postcssPresetEnv.
			 * For example, `-webkit-text-decoration` is not handled by
			 * LightingCSS (see https://caniuse.com/text-decoration).
			 */
			addPlugins(postcssPresetEnv());
		},
		rspack: (_, { appendPlugins, isDev }) => {
			if(isDev) return;

			if(useRsdoctor) {
				appendPlugins(new RsdoctorRspackPlugin({
					linter: {
						rules: { "ecma-version-check": "off" },
					},
					supports: {
						generateTileGraph: true,
					},
				}));
			}

			appendPlugins(new InjectManifest({
				swSrc: "./src/service/sw.js",
				// Locales other than English are loaded (and cached) on demand.
				exclude: [/\.ttf$/, /stockfish/, /[\\/]locale-[\w-]+\.\w+\.js$/],
			}));
		},
	},
});
