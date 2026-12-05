// Shared by the app and the service worker.
// When upgrading Stockfish, see lib/stockfish/README.md.

export const STOCKFISH_VERSION = "19";

/** Path (relative to the app root) where the Stockfish files are served. */
export const STOCKFISH_PATH = "modules/stockfish/";

const BASE = `stockfish-${STOCKFISH_VERSION}`;

/**
 * The files of the engine to use. The multi-threaded engine requires
 * SharedArrayBuffer, which needs cross-origin isolation
 * (see tools/isolation.js) and is not available in all environments.
 *
 * The first file is the engine;
 * it loads the .wasm file next to it with the same name.
 */
export function getStockfishFiles(thread: boolean): string[] {
	const base = thread ? BASE : `${BASE}-single`;
	return [`${base}.js`, `${base}.wasm`];
}

/** All files of the current version. */
export const STOCKFISH_FILES = [
	...getStockfishFiles(true),
	...getStockfishFiles(false),
];
