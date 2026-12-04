/**
 * Makes sure that the page is controlled by our service worker, so that it
 * gets the COOP/COEP headers (added by the service worker, as GitHub Pages
 * doesn't support custom headers) and becomes cross-origin isolated if the
 * browser supports it. Only then can we tell whether SharedArrayBuffer
 * (and thus multi-threaded WASM) is available.
 *
 * Pitfalls (learned from the kid-choice project):
 *
 * - Don't use `navigator.serviceWorker.ready`. Other apps on the same origin
 *   may register service workers with a larger scope, and `ready` could
 *   resolve with those registrations,
 *   so we would reload before ours takes over.
 *   Wait for our own registration to activate instead.
 * - Limit the number of automatic reloads, to avoid infinite reloading.
 *   The count is only valid within a short window,
 *   so that tabs that failed before can try again later.
 * - Safari doesn't support `COEP: credentialless`, so it can't be isolated
 *   even when controlled. That's fine; it will use the single-threaded engine.
 */

const MAX_RELOADS = 2;
const RELOAD_KEY = "fen-tool:isolation-reloads";
const RELOAD_WINDOW = 15000;

function readReloads() {
	try {
		const saved = JSON.parse(sessionStorage.getItem(RELOAD_KEY) ?? "null");
		return saved && Date.now() - saved.at < RELOAD_WINDOW ? saved.n : 0;
	} catch {
		return 0;
	}
}

function writeReloads(n) {
	try {
		const value = JSON.stringify({ n, at: Date.now() });
		sessionStorage.setItem(RELOAD_KEY, value);
	} catch {
		// Ignore; we only lose the protection against infinite reloading
	}
}

/**
 * @param {ServiceWorkerRegistration} reg
 * @returns {Promise<ServiceWorker>}
 */
function whenActivated(reg) {
	return new Promise((resolve, reject) => {
		const worker = reg.installing ?? reg.waiting ?? reg.active;
		if(!worker) {
			reject(new Error("No service worker"));
			return;
		}
		if(worker.state == "activated") {
			resolve(worker);
			return;
		}
		worker.addEventListener("statechange", () => {
			if(worker.state == "activated") resolve(worker);
		});
	});
}

/**
 * Resolves to `true` if the page is ready (or there's nothing more we can do),
 * or `false` if the page is reloading, in which case the caller should stop.
 *
 * @param {Action} [beforeReload] Called right before reloading.
 * @returns {Promise<boolean>}
 */
export async function ensureControlled(beforeReload) {
	if(!isHttps || !("serviceWorker" in navigator)) return true;
	try {
		// Same as in index.html; this returns the existing registration.
		const reg = await navigator.serviceWorker.register("./sw.js", { scope: "/fen-tool/" });
		const worker = await whenActivated(reg);
		if(navigator.serviceWorker.controller?.scriptURL == worker.scriptURL) {
			writeReloads(0);
			return true;
		}
		const reloads = readReloads();
		if(reloads >= MAX_RELOADS) return true;
		writeReloads(reloads + 1);
		beforeReload?.();
		location.reload();
		return false;
	} catch {
		return true;
	}
}
