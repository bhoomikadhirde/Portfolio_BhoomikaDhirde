/**
 * Fonts used only inside the book (never loaded by Professional mode).
 * Google Fonts, SIL Open Font License (see ASSETS.md).
 */
const BOOK_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&family=Cinzel:wght@600;700&family=Cinzel+Decorative:wght@400;700&family=IM+Fell+English:ital@0;1&display=swap';

let stylesheetLoaded: Promise<void> | null = null;

export function ensureBookFonts(): Promise<void> {
  if (stylesheetLoaded) return stylesheetLoaded;
  stylesheetLoaded = new Promise<void>((resolve) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = BOOK_FONTS_HREF;
    // Resolve either way: a blocked font CSS must not block the book.
    link.onload = () => resolve();
    link.onerror = () => resolve();
    document.head.append(link);
  });
  return stylesheetLoaded;
}

const extraFonts = new Map<string, Promise<void>>();

/** Loads one more Google Fonts stylesheet (e.g. a chapter's heading font), once. Never rejects. */
export function ensureFontCss(href: string): Promise<void> {
  const known = extraFonts.get(href);
  if (known) return known;
  const loaded = new Promise<void>((resolve) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = () => resolve();
    link.onerror = () => resolve();
    document.head.append(link);
  });
  extraFonts.set(href, loaded);
  return loaded;
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Waits for the key book fonts, but never longer than `timeoutMs`. */
export async function bookFontsReady(timeoutMs = 2500): Promise<void> {
  const ready = (async () => {
    await ensureBookFonts();
    if (!('fonts' in document)) return;
    await Promise.all([
      document.fonts.load('700 1em "Cinzel Decorative"'),
      document.fonts.load('1em "IM Fell English"'),
      document.fonts.load('600 1em "Caveat"'),
    ]);
  })().catch(() => undefined);
  await Promise.race([ready, wait(timeoutMs)]);
}
