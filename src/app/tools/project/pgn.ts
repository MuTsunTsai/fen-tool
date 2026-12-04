import { Chess } from "chess.js";

import { makeEntry } from "./entry";
import { inferMoveOrdering } from "app/meta/popeye/popeye";
import { toPopeyePiece } from "app/meta/popeye/base";
import { parsePgn } from "./pgnParser";

import type { Move } from "chess.js";
import type { ProjectEntry } from "./entry";
import type { Game, Line } from "./pgnParser";

/**
 * Parsing PGN files that contain multiple problems (or studies),
 * converting each game into a Popeye entry of the project,
 * with the moves (including variations) converted to Popeye output format,
 * so that they can be played through like an Olive project.
 */

/** NAGs that are shown as annotations of the move. */
const MOVE_NAGS = ["", "!", "?", "!!", "??", "!?", "?!"];

/** NAGs of position evaluation, shown as comments. */
const EVAL_NAGS: Record<number, string> = {
	10: "=", 11: "=", 12: "=", 13: "∞",
	14: "⩲", 15: "⩱", 16: "±", 17: "∓", 18: "+−", 19: "−+",
};

const INIT_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

/** Maximal length of a line in the solution, before wrapping. */
const MAX_LINE = 72;
const BASE_INDENT = 3;
const INDENT = 3;

export function parsePgnFormat(content: string): ProjectEntry[] | null {
	if(!(/^\s*\[\w+\s+"/m).test(content)) return null;
	try {
		const games = parsePgn(content);
		if(!games.length) return null;
		return games.map((game, i) => makeEntry(toEntry(game), i));
	} catch(e) {
		console.log(e);
		return null;
	}
}

function toEntry(game: Game): Omit<ProjectEntry, "id"> {
	const { headers } = game;
	const fen = normalizeFEN(headers.FEN || INIT_FEN);
	const stipulation = getStipulation(headers);
	const popeye: string[] = [];
	const author = getHeader(headers, "White");
	if(author) popeye.push("Author " + author);
	const origin = getOrigin(headers);
	if(origin) popeye.push("Origin " + origin);
	if(stipulation) {
		popeye.push("Stipulation " + stipulation);
		popeye.push("Option Variation");
	} else {
		const remark = getRemark(headers, fen);
		if(remark) popeye.push("Remark " + remark);
	}

	const { solution } = toSolution(game.line, fen, stipulation);

	return {
		fen,
		popeye: popeye.join("\n"),
		...solution.trim() ? { solution } : {},
	};
}

type Headers = Record<string, string>;

function getHeader(headers: Headers, name: string): string | undefined {
	const value = headers[name]?.trim();
	return value && !(/^[?-]*$/).test(value) ? value : undefined;
}

function getOrigin(headers: Headers): string | undefined {
	const event = getHeader(headers, "Event");
	const date = getHeader(headers, "Date") ?? getHeader(headers, "EventDate");
	const year = date?.match(/^\d{4}/)?.[0];
	if(!event) return year;
	return year && !event.includes(year) ? `${event}, ${year}` : event;
}

const STIPULATION =
	/\b(self|help|series[ -]?help)?[ -]?(mate|stalemate) in (\d+)/i;

const STIPULATION_TYPES: Record<string, string> = {
	self: "s",
	help: "h",
	serieshelp: "ser-h",
};

/**
 * Infers the Popeye stipulation from the headers. There's no standard for
 * this, but it is common to put it in the Black tag (or the White tag).
 */
function getStipulation(headers: Headers): string | undefined {
	for(const name of ["Black", "White", "Event"]) {
		const text = headers[name];
		if(!text) continue;
		const m = text.match(STIPULATION);
		if(!m) continue;
		const goal = m[2].toLowerCase() == "mate" ? "#" : "=";
		const type = m[1]?.toLowerCase().replace(/[ -]/g, "") ?? "";
		return (STIPULATION_TYPES[type] ?? "") + goal + m[3];
	}
	return undefined;
}

/** For studies and the like, describes the goal in words. */
function getRemark(headers: Headers, fen: string): string | undefined {
	const black = getHeader(headers, "Black");
	if(black && (/\bto (play|move)\b/i).test(black)) return black;
	const side = fen.split(" ")[1] == "b" ? "Black" : "White";
	switch(headers.Result) {
		case "1-0":
			return side == "White" ?
				"White to play and win" : "Black to play, White wins";
		case "0-1":
			return side == "Black" ?
				"Black to play and win" : "White to play, Black wins";
		case "1/2-1/2": return `${side} to play and draw`;
		default: return black;
	}
}

/** chess.js rejects move number 0, which is common in problem databases. */
function normalizeFEN(fen: string): string {
	const parts = fen.trim().split(/\s+/);
	const defaults = ["", "w", "-", "-", "0", "1"];
	for(let i = parts.length; i < defaults.length; i++) parts.push(defaults[i]);
	if(!(Number(parts[5]) >= 1)) parts[5] = "1";
	return parts.slice(0, defaults.length).join(" ");
}

interface Solution {
	solution: string;
	/** Board positions after each move, in the order they appear. */
	positions: string[];
}

export function toSolution(
	line: Line, fen: string, stipulation?: string
): Solution {
	const ordering = inferMoveOrdering(stipulation ?? "");
	// The move counts in Popeye output depend on the move ordering
	// of the stipulation, not the colors.
	const turn = fen.split(" ")[1];
	const context: WriteContext = {
		offset: turn == ordering[0] ? 0 : 1,
		lines: [],
		positions: [],
	};
	writeLine(line, fen, 0, 0, context);
	return {
		solution: context.lines.join("\n"),
		positions: context.positions,
	};
}

interface WriteContext {
	/** 1 if the first move is made by the second player of the ordering. */
	offset: number;
	lines: string[];
	positions: string[];
}

function writeLine(
	line: Line, fen: string, plyIndex: number, depth: number,
	context: WriteContext
): void {
	const chess = new Chess(fen, { skipValidation: true });
	const { offset } = context;
	const positions: string[] = [];
	const tokens: string[] = line.comments.map(toComment);
	const branches: { line: Line, fen: string, index: number }[] = [];

	for(const [k, ply] of line.plies.entries()) {
		const before = chess.fen();
		let move: Move;
		try {
			move = chess.move(normalizeSan(ply.san), { strict: false });
		} catch {
			// Keep the rest of the line as a comment, so that nothing is lost.
			tokens.push(`{${line.plies.slice(k).map(p => p.san).join(" ")}}`);
			break;
		}
		const index = plyIndex + k;
		const n = index + offset;
		const count = Math.floor(n / 2) + 1 + (n % 2 ? "..." : ".");
		let text = count + toPopeyeMove(move) + getSuffix(chess);
		for(const nag of ply.nags) {
			if(MOVE_NAGS[nag]) text += " " + MOVE_NAGS[nag];
			else if(EVAL_NAGS[nag]) text += ` {${EVAL_NAGS[nag]}}`;
		}
		for(const comment of ply.comments) text += " " + toComment(comment);
		tokens.push(text);
		positions.push(chess.fen().split(" ")[0]);
		for(const variation of ply.variations) {
			branches.push({ line: variation, fen: before, index });
		}
	}

	const indent = BASE_INDENT + depth * INDENT;
	if(tokens.length) wrap(tokens, indent, context.lines);
	context.positions.push(...positions);

	// Popeye playback finds the position to start a variation from by
	// retracting to the same move count, so the variations of later moves
	// must come first; otherwise the earlier moves would have been retracted.
	// Variations of the same move keep their order.
	const order = branches.map((_, k) => k).sort(
		(a, b) => branches[b].index - branches[a].index || a - b
	);
	for(const branch of order.map(k => branches[k])) {
		const { index } = branch;
		writeLine(branch.line, branch.fen, index, depth + 1, context);
	}
}

/**
 * Comments could contain moves like `a7-a8=Q`, which would be taken as
 * moves by Popeye playback. Use non-breaking hyphens (and times) instead.
 */
function toComment(text: string): string {
	text = text.replace(
		/([a-h][1-8])([-*])(?=[a-h][1-8])/g,
		(_, sq: string, sep: string) => sq + (sep == "-" ? "\u2011" : "\u00d7")
	);
	return `{${text}}`;
}

/** Joins the tokens into lines of limited length. */
function wrap(tokens: string[], indent: number, out: string[]): void {
	let current = " ".repeat(indent);
	let empty = true;
	for(const token of tokens) {
		if(!empty && current.length + token.length + 1 > MAX_LINE) {
			out.push(current);
			current = " ".repeat(indent + 2);
			empty = true;
		}
		current += (empty ? "" : " ") + token;
		empty = false;
	}
	out.push(current);
}

function normalizeSan(san: string): string {
	return san
		.replace(/^0-0-0/, "O-O-O")
		.replace(/^0-0/, "O-O")
		.replace(/[+#]+$/, "");
}

function toPopeyeMove(move: Move): string {
	if(move.isKingsideCastle()) return "0-0";
	if(move.isQueensideCastle()) return "0-0-0";
	const piece = move.piece == "p" ? "" : toPopeyePiece(move.piece.toUpperCase());
	let text = piece + move.from + (move.captured ? "*" : "-") + move.to;
	if(move.isEnPassant()) text += " ep.";
	if(move.promotion) text += "=" + toPopeyePiece(move.promotion.toUpperCase());
	return text;
}

function getSuffix(chess: Chess): string {
	if(chess.isCheckmate()) return " #";
	if(chess.isStalemate()) return " =";
	if(chess.inCheck()) return " +";
	return "";
}
