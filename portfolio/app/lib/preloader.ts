export const PRELOADER_SEEN_KEY = "portfolio-preloader-seen";
export const PRELOADER_DURATION_MS = 320;

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function shouldShowPreloader(options: {
  prefersReducedMotion: boolean;
  storage?: StorageLike | null;
}): boolean {
  if (options.prefersReducedMotion) return false;
  if (!options.storage) return true;
  try {
    if (options.storage.getItem(PRELOADER_SEEN_KEY) === "1") {
      return false;
    }
    options.storage.setItem(PRELOADER_SEEN_KEY, "1");
  } catch {
    // Storage may be blocked in restricted browsing contexts.
  }
  return true;
}
