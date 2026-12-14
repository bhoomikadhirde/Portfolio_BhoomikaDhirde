import type { ReactNode } from 'react';
import { CoverOrnament } from './CoverOrnament';
import { NARROW_QUERY, useMediaQuery } from '../../lib/useMediaQuery';

export type BookState = 'closed' | 'opening' | 'open';

/**
 * A page caught mid-turn. Its front is the earlier spread's right page and its back the later
 * spread's left page; `forward` flips it right-to-left, `back` left-to-right.
 */
export interface TurningLeaf {
  readonly key: string;
  readonly direction: 'forward' | 'back';
  readonly front: ReactNode;
  /** Earlier spread's left page: on narrow screens it is stacked above `front`. */
  readonly frontLead: ReactNode;
  readonly back: ReactNode;
  readonly onDone: () => void;
}

interface BookProps {
  readonly state: BookState;
  /** Title (real text) laid over the cover medallion. */
  readonly title: ReactNode;
  /** Cord, tassel and charms. */
  readonly closure?: ReactNode;
  /** Pasted on the inside of the front cover (left page of the first spread). */
  readonly leftPage?: ReactNode;
  /** The first page of the page block (right page). */
  readonly rightPage?: ReactNode;
  readonly leaf?: TurningLeaf | null;
}

/**
 * The leather book as a CSS 3D object: back board, page block (with visible page
 * edges), spine and a front cover that swings open around its hinge.
 * On narrow screens the open book shows one page with both pages' content stacked.
 */
export function Book({ state, title, closure, leftPage, rightPage, leaf = null }: BookProps) {
  const narrow = useMediaQuery(NARROW_QUERY);
  const isOpen = state === 'open';

  return (
    <div className={`book book--${state}`}>
      <div className="book__back" />
      <div className="book__spine" />

      {/*
        The cover comes before the page block so the left page is read and tabbed before the
        right one; what is drawn in front is decided by 3D depth, not by this order.
      */}
      <div className="book__cover">
        <div className="book__cover-front">
          <div className="cover-leather" />
          <CoverOrnament />
          <div className="cover-title-wrap">{title}</div>
          {closure}
        </div>
        <div className="book__cover-back">
          <div className="book__page book__page--left" inert={!isOpen || narrow}>
            {!narrow && <div className="page-content">{leftPage}</div>}
          </div>
        </div>
      </div>

      <div className="book__block">
        <div className="book__edge book__edge--fore" />
        <div className="book__edge book__edge--top" />
        <div className="book__edge book__edge--bottom" />
        {/* `inert` keeps hidden pages out of the tab order until the book is open. */}
        <div className="book__page book__page--right" inert={!isOpen}>
          <div className="page-content">
            {narrow && leftPage}
            {rightPage}
          </div>
        </div>
        {leaf && (
          <div
            key={leaf.key}
            className={`book__leaf book__leaf--${leaf.direction}`}
            aria-hidden="true"
            inert
            onAnimationEnd={(e) => {
              if (e.target === e.currentTarget) leaf.onDone();
            }}
          >
            <div className="book__page book__leaf-face book__leaf-front">
              <div className="page-content">
                {narrow && leaf.frontLead}
                {leaf.front}
              </div>
            </div>
            <div className="book__page book__leaf-face book__leaf-back">
              <div className="page-content">{leaf.back}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
