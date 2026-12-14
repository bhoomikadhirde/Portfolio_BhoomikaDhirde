import { useEffect, useId, useRef } from 'react';
import { study } from '../../data/content';
import { hrefs } from '../../router/routes';
import { playSfx } from '../../components/Audio/audioManager';
import { Icon } from '../../components/Icon';
import { PotionBottle } from './art/Props';
import { projectNames, usedInText, type Potion } from './study';

interface PotionCardProps {
  readonly potion: Potion | null;
  readonly inCauldron: boolean;
  readonly onPour: (potion: Potion) => void;
  readonly onClose: () => void;
}

/** A parchment card for one potion (skill): where it was used. A native modal dialog. */
export function PotionCard({ potion, inCauldron, onPour, onClose }: PotionCardProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (potion && !dialog.open) {
      dialog.showModal();
      playSfx('parchment');
    } else if (!potion && dialog.open) {
      dialog.close();
    }
  }, [potion]);

  const used = potion?.skill.usedIn ?? [];

  return (
    <dialog
      ref={ref}
      className="potion-card"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      {potion && (
        <article className={`potion-card__sheet potion-card__sheet--${potion.school}`}>
          <button type="button" className="potion-card__close" aria-label={study.card.closeLabel} onClick={() => ref.current?.close()}>
            <Icon name="close" size={20} />
          </button>
          <div className="potion-card__bottle">
            <PotionBottle shape={potion.shape} hue={potion.hue} />
          </div>
          <p className="potion-card__kicker">
            {study.card.kicker} · {study.schools[potion.school].name}
          </p>
          <h2 className="potion-card__title" id={titleId}>
            {potion.label}
          </h2>
          <p className="potion-card__skill">{potion.skill.name}</p>
          <p className="potion-card__used">
            {usedInText(used.length)}
          </p>
          {used.length > 0 && (
            <section className="potion-card__section">
              <h3>{study.card.brewedInto}</h3>
              <ul className="potion-card__projects">
                {projectNames(used).map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
              <a className="potion-card__link" href={hrefs.chapter('pirate')}>
                <Icon name="arrow-right" size={16} />
                {study.card.voyage}
              </a>
            </section>
          )}
          <div className="potion-card__actions">
            <button type="button" className="potion-card__button" disabled={inCauldron} onClick={() => onPour(potion)}>
              {inCauldron ? study.card.poured : study.card.pour}
            </button>
            <button type="button" className="potion-card__button potion-card__button--quiet" onClick={() => ref.current?.close()}>
              {study.card.close}
            </button>
          </div>
        </article>
      )}
    </dialog>
  );
}
