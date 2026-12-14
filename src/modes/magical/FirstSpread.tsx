import { useCallback, useState } from 'react';
import { book } from '../../data/content';
import { Icon } from '../../components/Icon';
import { IntroVideo } from './IntroVideo';
import { Typewriter } from './Typewriter';

interface IntroPageProps {
  /** False for the copy drawn on a turning page: no video playback, no typing. */
  readonly live: boolean;
  /** The book is open on this spread. */
  readonly active: boolean;
  readonly reducedMotion: boolean;
}

/** Left page of the first spread: the animated hello and the speech bubble (spec 7.5 and 7a). */
export function IntroPage({ live, active, reducedMotion }: IntroPageProps) {
  const [speaking, setSpeaking] = useState(false);
  const onStart = useCallback(() => setSpeaking(true), []);

  return (
    <section className="spread-page spread-page--intro" aria-label="Introduction">
      <IntroVideo active={live && active} reducedMotion={reducedMotion} onStart={onStart} />
      {/* Captions are always visible: the bubble types along with the greeting. */}
      <p className="speech-bubble">
        <Typewriter text={book.greeting} start={speaking} instant={reducedMotion || !live} />
      </p>
    </section>
  );
}

interface InvitationPageProps {
  readonly onTurn?: (() => void) | undefined;
}

/** Right page of the first spread: an invitation to turn the page. */
export function InvitationPage({ onTurn }: InvitationPageProps) {
  return (
    <section className="spread-page spread-page--invite" aria-labelledby="invite-title">
      <h2 id="invite-title" className="spread-page__title" data-fairy-perch="invite">
        {book.invitation.title}
      </h2>
      <p className="spread-page__body">{book.invitation.body}</p>
      <button type="button" className="page-turn page-turn--next" onClick={onTurn}>
        {book.invitation.turn}
        <Icon name="arrow-right" size={16} />
      </button>
      <span className="page-seal" aria-hidden="true" />
    </section>
  );
}
