/* global __STOCKFISH_SIZES__ -- defined in rsbuild.config.ts */
import { clone } from "app/meta/clone";
import { env } from "app/meta/env";
import { SQ } from "app/meta/popeye/base";
import { orthodoxFEN } from "app/interface/squares";
import { STOCKFISH, onSession, state, status, store } from "app/store";
import { importGame, loadChessModule } from "./play/play";
import { alert } from "app/meta/dialogs";
import { t } from "app/i18n";
import { StockfishRunning, StockfishStatus } from "app/meta/enum";
import { STOCKFISH_PATH, getStockfishFiles } from "app/meta/stockfish";
import { ensureControlled } from "./isolation";

/**
 * Minimal amount of memory required to run Stockfish.
 */
const MIN_MEMORY = 4;

const DEPTH_THRESHOLD = 4;
const PERCENTAGE = 100;
const HTTP_SUCCESS = 200;
const INFO_OFFSET = 5;
const CONCURRENCY_SAVING = 4;
const DRAW_THRESHOLD = 1;
const MB = 1048576;

onSession(() => {
	if(state.stockfish.lines.length) {
		const lines = state.stockfish.lines;
		const header = state.stockfish.header;
		state.stockfish.lines = [];
		state.stockfish.header = [];
		loadChessModule().then(m => {
			module = m;
			state.stockfish.lines = lines;
			state.stockfish.header = header;
		});
	}
	if(sessionStorage.getItem(DOWNLOAD_KEY)) {
		sessionStorage.removeItem(DOWNLOAD_KEY);
		const { status: current } = status.stockfish;
		if(current == StockfishStatus.notDownloaded) Stockfish.download();
	}
});

/** @type {Worker} */
let stockfish;

/** @type {import("app/modules/chess/chess")} */
let module;

/** @type {import("app/modules/chess/chess").Chess} */
let chess;

/** @type {string} */
let fen;

function cmd(text) {
	stockfish.postMessage(text);
}
window.cmd = cmd; // For dev purpose

const regMove = `(${SQ})(${SQ})([qrbn]?)`;

/** Files of the engine to use in the current environment. */
const files = getStockfishFiles(env.thread);

/**
 * Session flag for resuming the download after reloading,
 * see {@link Stockfish.download}.
 */
const DOWNLOAD_KEY = "fen-tool:stockfish-download";

function init(memory) {
	if(stockfish) return Promise.resolve();
	return new Promise((resolve, reject) => {
		status.stockfish.running = StockfishRunning.starting;
		stockfish = new Worker(STOCKFISH_PATH + files[0]);
		stockfish.onmessage = e => {
			const msg = e.data;
			console.info(msg);
			if(msg == "readyok") {
				status.stockfish.running = StockfishRunning.running;
				resolve();
			}
			if(msg.startsWith("info ")) parseInfo(msg.substring(INFO_OFFSET));
			if(msg.match(new RegExp(`^bestmove ${regMove}`))) findBest();
		};
		stockfish.onerror = e => {
			if(e.message.includes("RangeError")) reject(-1);
			else if(e.message.includes("memory")) reject(t("stockfish.memory"));
			else reject(t("stockfish.unknownError"));
		};

		cmd("uci");
		if(env.thread) {
			cmd("setoption name Threads value " + Math.max(2, navigator.hardwareConcurrency - CONCURRENCY_SAVING));
		}
		cmd("setoption name Hash value " + memory);
		cmd("isready");
	});
}

function parseInfo(info) {
	// Prevent displaying weird results.
	if(status.stockfish.running != StockfishRunning.running) return;

	const multi = info.match(/multipv (\d+)/);
	if(!multi) return;
	const index = Number(multi[1]) - 1;

	const mate = info.match(/mate (-?)(\d+)/);
	const score = info.match(/score cp (-?\d+)/);
	let cp = Number(score && score[1] || 0) / PERCENTAGE;
	let mateNum;

	if(mate) {
		const side = fen.split(" ")[1] == "w" == Boolean(mate[1]) ? "Black" : "White";
		mateNum = Number(mate[2]) + state.stockfish.header.length / 2;
		if(index == 0) state.stockfish.mate = [side, mateNum];
	}
	if(index == 0) {
		const depth = info.match(/depth (\d+)/);
		if(depth) state.stockfish.depth = depth[1];
		if(score) state.stockfish.score = cp;
	}
	const moves = info.match(new RegExp(`pv (${regMove}(?: ${regMove})*)`));
	if(moves) {
		if(state.stockfish.lines[index]?.raw == moves[1]) return;
		const matches = moves[1].split(" ").map(m => m.match(new RegExp(regMove)));
		state.stockfish.moves = [];
		// chess.init(fen);
		// for(const move of state.stockfish.header) {
		// 	const m = chess.move(move);
		// 	m.annotation = move.annotation;
		// }
		const h = state.stockfish.header;
		chess.init(h.length ? h[h.length - 1].after : fen);

		for(const match of matches) {
			const move = chess.move({
				from: match[1], to: match[2], promotion: match[3],
			});
			if(move.san.endsWith("=")) {
				// Stockfish doesn't stop here for some reason
				cp = 0;
				break;
			}
		}
		const line = {
			rawScore: getRawScore(mate, cp),
			score: mate ? mate[1] + "#" + mate[2] : cp.toFixed(2),
			raw: moves[1],
			moves: chess.state.history.concat(),
			pgn: chess.copyPGN(h),
		};
		state.stockfish.lines[index] = line;
	}
	if(store.Stockfish.study) annotate();
}

function getRawScore(mate, cp) {
	if(!mate) return cp;
	return mate[1] ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY;
}

function annotate() {
	const lines = state.stockfish.lines.filter(l => l && l.moves.length);
	if(lines.length <= 1) return false;
	lines.forEach(l => l.moves[0] && (l.moves[0].annotation = undefined));
	const win = lines.filter(l => l.rawScore > DRAW_THRESHOLD);
	if(win.length > 1) return false;
	if(win.length == 1) {
		win[0].moves[0].annotation = "!";
		return true;
	}
	const draw = lines.filter(l => l.rawScore > -DRAW_THRESHOLD);
	if(draw.length == 1) {
		draw[0].moves[0].annotation = "!";
		return true;
	}
	return false;
}

function findBest() {
	const depth = store.Stockfish.depth;
	if(!store.Stockfish.study || depth < DEPTH_THRESHOLD || !annotate()) {
		Stockfish.stop();
	} else {
		const h = state.stockfish.header;
		h.push(...state.stockfish.lines[0].moves.slice(0, 2));
		cmd("position fen " + h[h.length - 1].after);
		cmd("go depth " + depth);
	}
}

/**
 * Downloads a file (so that it gets cached),
 * reporting the number of bytes received so far.
 */
async function tryFetch(file, onProgress) {
	const response = await fetch(file);
	if(response.status != HTTP_SUCCESS || !response.body) throw new Error();
	const reader = response.body.getReader();
	let received = 0;
	for(;;) {
		// eslint-disable-next-line no-await-in-loop -- read in order
		const { done, value } = await reader.read();
		if(done) break;
		received += value.byteLength;
		onProgress(received);
	}
}

const downloadSize = files
	.reduce((sum, file) => sum + __STOCKFISH_SIZES__[file], 0);

/** The download size in MB, for display. */
export const STOCKFISH_DOWNLOAD_SIZE = Math.round(downloadSize / MB) + "MB";

async function tryInitMemory(ready, memory) {
	try {
		await ready;
	} catch(e) {
		if(e !== -1) throw e;
		// Reduce memory and try again
		Stockfish.stop();
		memory /= 2;
		if(memory < MIN_MEMORY) {
			throw new Error(t("stockfish.memory"), { cause: e });
		}
		await tryInitMemory(init(memory), memory);
	}
}

export const Stockfish = {
	async download() {
		gtag("event", "fen_stockfish_download");
		status.stockfish.status = StockfishStatus.downloading;
		// The service worker must be ready, otherwise caching won't work.
		// Also, we can't tell which engine to download
		// until the page is controlled by it.
		// In that case, reload and resume the download.
		const ready = await ensureControlled(
			() => sessionStorage.setItem(DOWNLOAD_KEY, "1")
		);
		if(!ready) return;
		const received = files.map(() => 0);
		status.stockfish.progress = 0;
		const update = () => {
			const total = received.reduce((sum, bytes) => sum + bytes, 0);
			status.stockfish.progress = Math.min(1, total / downloadSize);
		};
		try {
			await Promise.all(files.map((file, i) => {
				const url = STOCKFISH_PATH + file;
				return tryFetch(url, bytes => {
					received[i] = bytes;
					update();
				});
			}));
		} catch {
			alert(t("stockfish.downloadFailed"));
			status.stockfish.status = StockfishStatus.notDownloaded;
			return;
		}
		store.Stockfish.downloaded = files[0];
		status.stockfish.status = StockfishStatus.ready;
	},
	async analyze() {
		try {
			gtag("event", "fen_stockfish_run");
			const memory = 128; // Default memory
			const ready = init(memory);
			fen = orthodoxFEN();
			if(!fen) throw new Error(t("common.onlyOrthodox"));
			if(!module) {
				const m = await loadChessModule();
				if(!module) module = m;
			}
			chess = new module.Chess();
			chess.init(fen);
			await tryInitMemory(ready, memory);

			state.stockfish = clone(STOCKFISH);
			cmd("setoption name MultiPV value " + store.Stockfish.lines);
			cmd("ucinewgame");
			cmd("position fen " + fen);
			cmd("go depth " + store.Stockfish.depth);
		} catch(e) {
			Stockfish.stop();
			alert(e instanceof Error ? e.message : e);
			status.stockfish.running = StockfishRunning.stop;
		}
	},
	play(line) {
		gtag("event", "fen_stockfish_play");
		state.play.mode = "normal";
		state.tab = 6;
		importGame(line.pgn);
	},
	stop() {
		// Stop all Stockfish workers and release memory
		if(stockfish) stockfish.terminate();
		stockfish = undefined;
		status.stockfish.running = StockfishRunning.stop;
	},
	format(moves) {
		return module.formatGame(moves);
	},
};
