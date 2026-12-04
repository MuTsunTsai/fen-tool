import { defineConfig } from "@rstest/core";

export default defineConfig({
	include: ["test/specs/**/*.spec.ts"],
	source: {
		// Resolve `app/...` imports via test/tsconfig.json
		tsconfigPath: "test/tsconfig.json",
	},
	testEnvironment: "node",
	testTimeout: 0,
});
