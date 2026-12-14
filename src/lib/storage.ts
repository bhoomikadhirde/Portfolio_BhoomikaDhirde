/**
 * localStorage wrappers that never throw: storage can be unavailable
 * (private mode, blocked cookies, quota). The site must work without it.
 */
export function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore: remembering preferences is a nice-to-have.
  }
}
