import { lazy, type ComponentType } from "react";

/**
 * Recovery from "version skew".
 *
 * Every deploy renames the hashed route chunks (`courses-AbC123.js` …) and the
 * previous ones stop existing. A tab opened before the deploy still holds the
 * old `index.html` / entry bundle, so its first navigation to a lazy route asks
 * for a chunk that is now gone. The host answers with a plain-text 404, the
 * browser refuses it ("disallowed MIME type") and the dynamic import rejects.
 *
 * The fix is always the same: fetch a fresh `index.html`. We do that with ONE
 * automatic reload, guarded so a genuinely broken deploy can never loop.
 */

const RELOAD_KEY = "khawarizm:chunk-reload-at";
/** A second chunk failure inside this window means a reload did not help — surface the error instead of looping. */
const RELOAD_WINDOW_MS = 30_000;

let reloading = false;

const CHUNK_ERROR_PATTERN =
  /dynamically imported module|importing a module script failed|failed to fetch dynamically|loading chunk|chunkloaderror|unable to preload css|disallowed mime type/i;

/** True for the messages browsers and Vite use when a code-split chunk cannot be loaded. */
export function isChunkLoadError(error: unknown): boolean {
  const message = error instanceof Error ? `${error.name} ${error.message}` : String(error ?? "");
  return CHUNK_ERROR_PATTERN.test(message);
}

/**
 * Reloads the page once to pick up the latest deploy.
 * Returns `true` when a reload is (or already was) in flight; `false` when it was
 * refused because one just happened or storage is unavailable (no loop protection → no reload).
 */
export function reloadForNewVersion(): boolean {
  if (reloading) return true;
  try {
    const last = Number(window.sessionStorage.getItem(RELOAD_KEY) ?? 0);
    if (Date.now() - last < RELOAD_WINDOW_MS) return false;
    window.sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    return false;
  }
  reloading = true;
  window.location.reload();
  return true;
}

/**
 * Drop-in `React.lazy` that recovers from a missing chunk by reloading once.
 * While the reload is in flight the promise never settles, so Suspense keeps
 * showing its fallback instead of flashing an error.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function lazyWithRetry<T extends ComponentType<any>>(factory: () => Promise<{ default: T }>) {
  return lazy(async () => {
    try {
      return await factory();
    } catch (error) {
      if (isChunkLoadError(error) && reloadForNewVersion()) {
        return new Promise<{ default: T }>(() => {});
      }
      throw error;
    }
  });
}

/** Vite fires this when a preload of a dynamic import's chunk/CSS fails; handle it before the error is thrown. */
export function installPreloadErrorHandler() {
  window.addEventListener("vite:preloadError", (event) => {
    if (reloadForNewVersion()) event.preventDefault();
  });
}
