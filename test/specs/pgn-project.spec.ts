import { describe, expect, it } from "@rstest/core";

import { parsePgnFormat, toSolution } from "app/tools/project/pgn";
import { parsePgn } from "app/tools/project/pgnParser";
import { formatSolution } from "app/meta/popeye/popeye";

import type { ProjectEntry } from "app/tools/project/entry";

const PROBLEMS = `[Event "Some Magazine"]
[Site "?"]
[Date "1934.??.??"]
[White "Composer, A."]
[Black "White to play and mate in 2"]
[Result "1-0"]
[SetUp "1"]
[FEN "Bn1R4/5R1K/8/Qq1N4/4k3/1b1p4/3Pr1Pb/B6N w - - 0 0"]

1. g3 $1 {threatening 2.Rf4 mate} Qxa5 (1... Bxd5 2. Rf4#) (1... Bxg3 2.
Nxg3#) 2. Re8# 1-0

[Event "?"]
[Date "1901.??.??"]
[White "Composer, B."]
[Black "?"]
[Result "1/2-1/2"]
[SetUp "1"]
[FEN "8/2K5/8/2k5/1p6/8/8/1R6 b - - 0 1"]

1... Kb5 (1... b3 2. Kb7 $11) 2. Rxb4+ Kxb4 1/2-1/2

[Event "?"]
[White "Composer, C."]
[Black "Helpmate in 2 moves"]
[Result "1-0"]
[SetUp "1"]
[FEN "8/8/8/8/8/2k5/8/K1R5 b - - 0 1"]

1... Kb3 2. Rc2 Ka3 3. Ra2+ 1-0
`;

const SPECIAL = `[Event "Special moves"]
[SetUp "1"]
[FEN "r3k2r/8/8/3pP3/8/8/1p6/R3K2R w KQkq d6 0 1"]

1. exd6 {e.p.; compare a7-a8=Q} b1=N (1... O-O-O 2. 0-0 {castling with zeros}) 2. Kd1 *

[Event "Illegal"]
[SetUp "1"]
[FEN "4k3/8/8/8/8/8/8/4K3 w - - 0 1"]

1. Kd2 Kd7 2. Qd4 Ke6 *
`;

/** Plays the solution as the project would; returns the positions. */
function playback(entry: ProjectEntry): string[] {
	// Popeye FEN uses S for knights
	const initFEN = entry.fen.split(" ")[0].replace(/n/g, "s").replace(/N/g, "S");
	const html = formatSolution(entry.popeye!, initFEN, entry.solution!);
	return [...html.matchAll(/<span[^>]*class="step[^"]*" data-fen="([^"]*)"[^>]*>([^<]*)<\/span>/g)]
		.filter(m => m[2] != "*")
		.map(m => m[1].replace(/&#45;/g, "-"));
}

function checkPlayback(content: string): ProjectEntry[] {
	const entries = parsePgnFormat(content)!;
	const games = parsePgn(content);
	for(const [i, entry] of entries.entries()) {
		if(!entry.solution) continue;
		const stip = entry.popeye!.match(/Stipulation (\S+)/)?.[1];
		const { positions } = toSolution(games[i].line, entry.fen, stip);
		expect(playback(entry), `game ${i + 1}`).to.eql(positions);
	}
	return entries;
}

describe("PGN project", () => {

	it("Ignores non-PGN content", () => {
		expect(parsePgnFormat("8/8/8/8/8/8/8/8 w - - 0 1")).to.equal(null);
		expect(parsePgnFormat("---\nalgebraic:\n  white: [Ka1]\n")).to.equal(null);
	});

	it("Reads every game", () => {
		const entries = parsePgnFormat(PROBLEMS)!;
		expect(entries.length).to.equal(3);
		expect(entries[0].fen).to.equal("Bn1R4/5R1K/8/Qq1N4/4k3/1b1p4/3Pr1Pb/B6N w - - 0 1");
		expect(new Set(entries.map(e => e.id)).size).to.equal(3);
	});

	it("Converts the headers to Popeye input", () => {
		const [problem, study, helpmate] = parsePgnFormat(PROBLEMS)!;
		expect(problem.popeye).to.equal([
			"Author Composer, A.",
			"Origin Some Magazine, 1934",
			"Stipulation #2",
			"Option Variation",
		].join("\n"));
		expect(study.popeye).to.equal([
			"Author Composer, B.",
			"Origin 1901",
			"Remark Black to play and draw",
		].join("\n"));
		expect(helpmate.popeye).to.contain("Stipulation h#2");
	});

	it("Writes the moves in Popeye format", () => {
		const [problem, study, helpmate] = checkPlayback(PROBLEMS);
		expect(problem.solution).to.equal([
			"   1.g2-g3 ! {threatening 2.Rf4 mate} 1...Qb5*a5 2.Rd8-e8 #",
			"      1...Bb3*d5 2.Rf7-f4 #",
			"      1...Bh2*g3 2.Sh1*g3 #",
		].join("\n"));

		// Black moves first
		expect(study.solution).to.equal([
			"   1...Kc5-b5 2.Rb1*b4 + 2...Kb5*b4",
			"      1...b4-b3 2.Kc7-b7 {=}",
		].join("\n"));

		// In helpmates, Black is the first player
		expect(helpmate.solution).to.equal(
			"   1.Kc3-b3 1...Rc1-c2 2.Kb3-a3 2...Rc2-a2 +"
		);
	});

	it("Handles special moves and comments", () => {
		const [special, illegal] = checkPlayback(SPECIAL);
		expect(special.solution).to.contain("1.e5*d6 ep.");
		expect(special.solution).to.contain("1...b2-b1=S");
		expect(special.solution).to.contain("1...0-0-0 2.0-0");
		// Moves in comments must not be taken as moves
		expect(special.solution).to.contain("a7‑a8=Q");

		// The rest of the line is kept after an illegal move
		expect(illegal.solution).to.equal("   1.Ke1-d2 1...Ke8-d7 {Qd4 Ke6}");
	});

	it("Puts later variations first", () => {
		const content = `[FEN "4k3/8/8/8/8/8/8/4K2R w - - 0 1"]

1. Rh7 (1. Rh8+ Kd7) Kd8 (1... Kf8 2. Rh8+) 2. Rh8+ *`;
		const [entry] = checkPlayback(content);
		const lines = entry.solution!.split("\n").map(l => l.trim());
		expect(lines).to.eql([
			"1.Rh1-h7 1...Ke8-d8 2.Rh7-h8 +",
			"1...Ke8-f8 2.Rh7-h8 +",
			"1.Rh1-h8 + 1...Ke8-d7",
		]);
	});

});
