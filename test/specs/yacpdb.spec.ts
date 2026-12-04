import { describe, expect, it } from "@rstest/core";

import { toYACPDB } from "app/meta/fen";

describe("YACPDB syntax", () => {

	it("Is the same for orthodox pieces", () => {
		expect(toYACPDB("k")).to.equal("k");
		expect(toYACPDB("N")).to.equal("S");
	});

	it("Use ! for neutral pieces", () => {
		expect(toYACPDB("-k")).to.equal("(!k)");
		expect(toYACPDB("-N")).to.equal("(!S)");
	});

	it("Use number after pieces for rotation", () => {
		expect(toYACPDB("*1k")).to.equal("(k1)");
		expect(toYACPDB("-*2N")).to.equal("(!S2)");
	});

	it("Doesn't support text", () => {
		expect(toYACPDB("''12")).to.equal("");
	});

});
