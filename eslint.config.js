import { defineConfig } from "eslint/config";
import { createConfig } from "@mutsuntsai/eslint";

export default defineConfig([
	...createConfig({
		globals: {
			esm: ["./*.{js,ts}", "scripts/*.js"],
			browser: ["src/**"],
		},
		html: {
			"no-var": "off",
			"vars-on-top": "off",
		},
		ignores: ["docs/**/*", "lib/**/*.js"],
		import: {
			files: ["src/**/*.vue", "src/app/**/*.js", "**/*.ts", "./*.js"],
			project: [
				"src/app",
				"src/api",
				"src/gen",
				"src/vue",
			],
		},
		playwright: ["e2e/**"],
		rstest: ["test/**"],
	}),

	////////////////////////////////////////////////////////////////////////////
	// Specific scopes
	////////////////////////////////////////////////////////////////////////////

	{
		files: ["src/app/**/*.js"],
		languageOptions: {
			globals: {
				gtag: true,
				isHttps: true,
				swAtLoad: true,
			},
		},
	},
	{
		files: ["src/**/*.{ts,vue}"],
		rules: {
			"@typescript-eslint/explicit-function-return-type": ["warn", {
				allowExpressions: true,
			}],
		},
	},
]);
