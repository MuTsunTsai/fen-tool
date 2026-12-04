import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "@rstest/core";
import { createI18n } from "vue-i18n";

import { detectLocale, findLocale, getReadmeFile, getReadmeUrl, localeInfo, locales } from "app/i18n";

type Messages = { [key: string]: string | Messages };

const LOCALE_DIR = join(process.cwd(), "src/locale");

function load(file: string): Messages {
	return JSON.parse(readFileSync(join(LOCALE_DIR, file), "utf8"));
}

function flatten(obj: Messages, prefix = ""): [string, string][] {
	return Object.entries(obj).flatMap(([key, value]) =>
		typeof value == "string" ? [[prefix + key, value] as [string, string]] : flatten(value, prefix + key + "."));
}

function placeholders(message: string): string[] {
	return [...message.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort();
}

const en = load("en.json");
const enEntries = flatten(en);
const files = readdirSync(LOCALE_DIR).filter(f => f.endsWith(".json"));

const SAMPLE = "SAMPLE";

describe("Locales", () => {

	it("Every supported locale has a file", () => {
		const codes = files.map(f => f.replace(/\.json$/, "").toLowerCase()).sort();
		expect(codes).to.eql([...locales].sort());
	});

	for(const file of files) {
		describe(`${file}`, () => {
			const messages = load(file);
			const entries = flatten(messages);

			it("Has the same keys as en.json", () => {
				expect(entries.map(([key]) => key))
					.to.eql(enEntries.map(([key]) => key));
			});

			it("Has the same placeholders as en.json", () => {
				const map = new Map(entries);
				for(const [key, message] of enEntries) {
					expect(placeholders(map.get(key) ?? ""), key).to.eql(placeholders(message));
				}
			});

			it("Matches the language menu", () => {
				const code = file.replace(/\.json$/, "").toLowerCase();
				expect(localeInfo[code]).to.eql({
					name: messages.name, emoji: messages.emoji,
				});
			});

			it("Compiles every message", () => {
				const i18n = createI18n<[Messages], "test", false>({
					legacy: false,
					locale: "test",
					messages: { test: messages },
					warnHtmlMessage: false,
					missingWarn: false,
					fallbackWarn: false,
				});
				const { t } = i18n.global;
				for(const [key, message] of entries) {
					const names = placeholders(message);
					const isList = names.every(n => /^\d+$/.test(n));
					const args = isList ?
						names.map(() => SAMPLE) :
						Object.fromEntries(names.map(n => [n, SAMPLE]));
					const result = t(key, args as Record<string, unknown>);
					expect(result, key).not.to.equal(key);
					expect(result, key).not.to.match(/[{}]/);
					expect(names.length == 0 || result.includes(SAMPLE), key)
						.to.be.true;
				}
			});
		});
	}

});

describe("README", () => {

	it("Exists for every locale", () => {
		for(const loc of locales) {
			const file = join(process.cwd(), getReadmeFile(loc));
			expect(existsSync(file), loc).to.be.true;
		}
	});

	it("Links to the right file", () => {
		expect(getReadmeFile("pt-br")).to.equal("README.pt-BR.md");
		expect(getReadmeUrl("ja")).to.equal("https://github.com/MuTsunTsai/fen-tool/blob/main/README.ja.md");
		expect(getReadmeUrl("en")).to.equal("https://github.com/MuTsunTsai/fen-tool");
	});

});

describe("Locale detection", () => {

	it("Matches by the primary language", () => {
		expect(findLocale("de-AT")).to.equal("de");
		expect(findLocale("en_GB")).to.equal("en");
		expect(findLocale("ja")).to.equal("ja");
		expect(findLocale("zh-TW")).to.equal(undefined);
	});

	it("Distinguishes Portuguese variants", () => {
		expect(findLocale("pt-BR")).to.equal("pt-br");
		expect(findLocale("pt")).to.equal("pt-br");
		expect(findLocale("pt-PT")).to.equal("pt-pt");
		expect(findLocale("pt-AO")).to.equal("pt-pt");
	});

	it("Uses the first supported language", () => {
		expect(detectLocale(["zh-TW", "fr-CA", "en"])).to.equal("fr");
		expect(detectLocale(["zh-TW", "ko"])).to.equal("en");
		expect(detectLocale([])).to.equal("en");
	});

});
