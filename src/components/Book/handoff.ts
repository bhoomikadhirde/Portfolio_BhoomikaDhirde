/**
 * The cover opens the book itself before the visitor picks Magical; this flag lets the
 * magical page carry on from the open book instead of closing and opening it again.
 * Module state, so a refresh on #/magic still plays the full opening.
 */
let bookOpen = false;

export function setBookOpen(open: boolean): void {
  bookOpen = open;
}

export function isBookOpen(): boolean {
  return bookOpen;
}
