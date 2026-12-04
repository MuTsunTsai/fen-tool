# Stockfish

Current version: [Stockfish.js](https://github.com/nmrugg/stockfish.js) v19.0.1
([release](https://github.com/nmrugg/stockfish.js/releases/tag/v19.0.1)),
the full (non-lite) engines, in both multi-threaded and single-threaded flavors:

- `stockfish-19.js` / `stockfish-19.wasm`
- `stockfish-19-single.js` / `stockfish-19-single.wasm`

Since v16.1, the NNUE network is embedded in the `.wasm` file
(which is why each one is about 99MB), and the `.js` file loads the `.wasm` file next to it with the same name.
Users only download the flavor their browser can run (see `getStockfishFiles()` in `src/app/meta/stockfish.ts`);
the download size and progress are computed from the file sizes at build time.

To update:

1. Download the four files from the release assets
   (e.g. `gh release download <tag> -R nmrugg/stockfish.js -p "stockfish-<ver>.*" -p "stockfish-<ver>-single.*"`),
   and verify them against the SHA-256 digests on the release page.
2. Add this line to the beginning of both js files:

   ```js
   addEventListener("unhandledrejection", e=>{throw new Error(e.reason)});
   ```

3. Update `STOCKFISH_VERSION` in `src/app/meta/stockfish.ts`.
   Users who have downloaded an older version will be asked to download again,
   and the service worker will remove the old files from the cache.
4. Update the `stockfish.analyze` text in every locale file, and the version in every README.
