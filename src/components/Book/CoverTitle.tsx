import { site, ui } from '../../data/content';

interface CoverTitleProps {
  /** h1 on the cover page; a plain paragraph where another heading leads the page. */
  readonly as?: 'h1' | 'p';
}

/** The title is real text over the medallion, never baked into an image. */
export function CoverTitle({ as: Tag = 'h1' }: CoverTitleProps) {
  const parts = ui.coverTitleParts;
  return (
    <Tag className="cover-title">
      {/* Screen readers get one clean sentence; the styled lines are visual only. */}
      <span className="visually-hidden">{site.coverTitle}</span>
      <span className="cover-title__lead" aria-hidden="true">
        {parts.lead}
      </span>
      <span className="cover-title__name" aria-hidden="true">
        {parts.name}
      </span>
      <span className="cover-title__tail" aria-hidden="true">
        {parts.tail}
      </span>
    </Tag>
  );
}
