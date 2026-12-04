import { describe, expect, it } from "@rstest/core";

import { createAbbrExp } from "app/meta/regex";

describe("RegExp utility", () => {

	it("Match initials of words", () => {
		const remark = new RegExp(createAbbrExp("remark"), "i");
		expect("s remar hello".match(remark)![0]).to.equal("remar");
		expect("sremark hello".match(remark)).to.equal(null);
		expect("remat hello".match(remark)).to.equal(null);
	});
});
