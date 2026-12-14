import { book } from '../../data/content';
import { hrefs } from '../../router/routes';

/** A silk ribbon hanging from the top of every chapter: it always leads back to the contents. */
export function RibbonBookmark() {
  return (
    <a className="ribbon-bookmark" href={hrefs.magic} aria-label={book.chapterShell.backToContents}>
      <span className="ribbon-bookmark__text" aria-hidden="true">
        {book.chapterShell.ribbon}
      </span>
    </a>
  );
}
