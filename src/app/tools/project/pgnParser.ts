/**
 * A minimal PGN parser that keeps the variations, comments and NAGs,
 * and supports multiple games in one file.
 */

export interface Ply {
	san: string;
	nags: number[];
	comments: string[];
	/** Alternatives to this ply. */
	variations: Line[];
}

export interface Line {
	/** Comments before the first ply. */
	comments: string[];
	plies: Ply[];
}

export interface Game {
	headers: Record<string, string>;
	line: Line;
}

const RESULTS = ["1-0", "0-1", "1/2-1/2", "*"];

/** Move suffix annotations and the corresponding NAGs. */
const GLYPHS: Record<string, number> = {
	"!": 1, "?": 2, "!!": 3, "??": 4, "!?": 5, "?!": 6,
};

const TAG = /^\[(\w+)\s+"((?:[^"\\]|\\.)*)"\s*\]/;
// Not to be confused with castling written in zeros
const MOVE_NUMBER = /^\d+(?:\.+|(?=\s))/;
const TOKEN = /^[^\s{}()[\];$]+/;
const NAG = /^\$(\d+)/;

/** How many characters to look ahead when matching tokens. */
const LOOKAHEAD = 200;

export function parsePgn(content: string): Game[] {
	return new PgnParser(content).parse();
}

class PgnParser {

	private readonly _games: Game[] = [];
	private _game: Game | null = null;

	/** Whether the movetext of the current game has started. */
	private _started = false;

	/** The current line, followed by the variations being parsed. */
	private _stack: Line[] = [];

	private _index = 0;

	constructor(private readonly _content: string) { }

	public parse(): Game[] {
		const content = this._content;
		while(this._index < content.length) {
			const c = content[this._index];
			if((/\s/).test(c)) this._index++;
			else if(c == "%" && this._atLineStart()) this._skipLine(); // escape
			else if(c == "[") this._tag();
			else if(c == "{") this._comment();
			else if(c == ";") this._lineComment();
			else if(c == "(") this._openVariation();
			else if(c == ")") this._closeVariation();
			else if(c == "$") this._nag();
			else this._word();
		}
		return this._games;
	}

	private get _rest(): string {
		return this._content.slice(this._index, this._index + LOOKAHEAD);
	}

	private get _line(): Line {
		return this._stack[this._stack.length - 1];
	}

	private get _lastPly(): Ply | undefined {
		return this._line.plies.at(-1);
	}

	private _atLineStart(): boolean {
		return this._index == 0 || this._content[this._index - 1] == "\n";
	}

	private _skipLine(): void {
		this._index = nextLine(this._content, this._index);
	}

	private _ensureGame(): Game {
		if(!this._game) {
			this._game = { headers: {}, line: { comments: [], plies: [] } };
			this._games.push(this._game);
			this._stack = [this._game.line];
			this._started = false;
		}
		return this._game;
	}

	private _tag(): void {
		const m = this._content.slice(this._index).match(TAG);
		if(!m) {
			this._skipLine();
			return;
		}
		// A tag after the movetext begins a new game
		if(this._started) this._game = null;
		this._ensureGame().headers[m[1]] = m[2].replace(/\\(.)/g, "$1");
		this._index += m[0].length;
	}

	private _comment(): void {
		const end = this._content.indexOf("}", this._index);
		const stop = end < 0 ? this._content.length : end;
		this._addComment(this._content.slice(this._index + 1, stop));
		this._index = stop + 1;
	}

	private _lineComment(): void {
		const stop = nextLine(this._content, this._index);
		this._addComment(this._content.slice(this._index + 1, stop));
		this._index = stop;
	}

	private _addComment(text: string): void {
		this._ensureGame();
		text = text
			.replace(/\[%[^\]]*\]/g, "") // commands such as [%eval ...]
			.replace(/\s+/g, " ")
			.trim();
		if(!text) return;
		const ply = this._lastPly;
		if(ply) ply.comments.push(text);
		else this._line.comments.push(text);
	}

	private _openVariation(): void {
		this._ensureGame();
		this._started = true;
		const line: Line = { comments: [], plies: [] };
		this._lastPly?.variations.push(line);
		this._stack.push(line);
		this._index++;
	}

	private _closeVariation(): void {
		if(this._stack.length > 1) this._stack.pop();
		this._index++;
	}

	private _nag(): void {
		const m = this._rest.match(NAG);
		if(m) this._lastPly?.nags.push(Number(m[1]));
		this._index += m ? m[0].length : 1;
	}

	private _word(): void {
		const rest = this._rest;
		const result = RESULTS.find(r => isResult(rest, r));
		if(result) {
			// The game ends; anything after it belongs to the next game
			if(this._stack.length == 1) this._game = null;
			this._index += result.length;
			return;
		}
		const num = rest.match(MOVE_NUMBER);
		if(num) {
			this._index += num[0].length;
			return;
		}
		const token = rest.match(TOKEN)?.[0];
		if(!token) {
			this._index++;
			return;
		}
		this._ensureGame();
		this._started = true;
		addPly(this._line, token);
		this._index += token.length;
	}
}

function nextLine(content: string, i: number): number {
	const end = content.indexOf("\n", i);
	return end < 0 ? content.length : end;
}

function addPly(line: Line, token: string): void {
	const m = token.match(/^(.*?)([!?]{1,2})?$/)!;
	const nags: number[] = [];
	if(m[2] && GLYPHS[m[2]]) nags.push(GLYPHS[m[2]]);
	line.plies.push({ san: m[1], nags, comments: [], variations: [] });
}

function isResult(text: string, result: string): boolean {
	return text.startsWith(result) && !(/^[\w-]/).test(text[result.length] ?? " ");
}
