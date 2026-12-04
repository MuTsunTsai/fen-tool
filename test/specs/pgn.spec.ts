import { describe, expect, it } from "@rstest/core";

import { parseMoves } from "app/modules/chess/pgn";

describe("PGN Parsing", () => {

	it("Works with regular PGN", () => {
		const result = parseMoves("1. e4 e5 2. Nf3 Nc6");
		expect(result).to.eql(["e4", "e5", "Nf3", "Nc6"]);
	});

	it("Works with retros", () => {
		const result = parseMoves("-1. Kb3xPc3+ b4xPc3ep+ -2. c2-c4 Bc6-d5+");
		expect(result).to.eql(["Kb3xPc3+", "b4xPc3ep+", "c2-c4", "Bc6-d5+"]);
	});

	it("Works with comments in between", () => {
		const result = parseMoves("1. e4 { next token is number } 1... e5 2. Nf3 { or not } ...Nc6");
		expect(result).to.eql(["e4", "e5", "Nf3", "Nc6"]);
	});

	it("Works with passing moves", () => {
		const result = parseMoves("1... Qf6 2... Kb2 3... Ra2 4... Ka1 5... Rc2 6... Ka2 7... Qa1 8... Rb2 9. Nc3#");
		expect(result).to.eql(["Qf6", "...", "Kb2", "...", "Ra2", "...", "Ka1", "...", "Rc2", "...", "Ka2", "...", "Qa1", "...", "Rb2", "Nc3#"]);
	});

	it("Must have correct move numbers", () => {
		const result = parseMoves("1. e4 e5 c3 2. Nf3 Nc6");
		expect(result).to.eql(["e4", "e5"]);
	});

});
