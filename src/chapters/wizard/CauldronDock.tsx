import { useState } from 'react';
import { study } from '../../data/content';
import { hrefs } from '../../router/routes';
import { Icon } from '../../components/Icon';
import { Cauldron } from './art/Props';
import { brew, projectNames, type Potion } from './study';

interface CauldronDockProps {
  readonly ingredients: readonly Potion[];
  readonly open: boolean;
  readonly onToggle: (open: boolean) => void;
  readonly onDropSkill: (skill: string) => void;
  readonly onClear: () => void;
}

export const DRAG_TYPE = 'text/plain';

/**
 * The cauldron, always at hand in the corner. Potions can be dragged in (mouse),
 * or poured from a potion card (touch and keyboard).
 */
export function CauldronDock({ ingredients, open, onToggle, onDropSkill, onClear }: CauldronDockProps) {
  const [over, setOver] = useState(false);
  const [a, b] = ingredients;
  const result = a && b ? brew(a.skill.name, b.skill.name) : null;
  const color = result && result.length > 0 ? '#ffd36b' : result ? '#6b6478' : (b ?? a)?.hue[1] ?? '#9d7cff';

  return (
    <div
      className={`cauldron-dock ${open ? 'is-open' : ''} ${over ? 'is-over' : ''}`}
      onDragOver={(e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        const skill = e.dataTransfer.getData(DRAG_TYPE);
        if (skill) onDropSkill(skill);
      }}
    >
      <section className="cauldron-dock__panel" aria-label={study.cauldron.label} hidden={!open}>
        <div className="cauldron-dock__head">
          <h2>{study.cauldron.label}</h2>
          <button type="button" className="cauldron-dock__close" aria-label={study.cauldron.close} onClick={() => onToggle(false)}>
            <Icon name="close" size={18} />
          </button>
        </div>
        <ul className="cauldron-dock__slots">
          {[a, b].map((p, i) => (
            <li key={i} className={p ? 'is-filled' : ''} style={p ? { borderColor: p.hue[1] } : undefined}>
              {p ? (
                <>
                  <span className="cauldron-dock__potion">{p.label}</span>
                  <span className="cauldron-dock__skill">{p.skill.name}</span>
                </>
              ) : (
                <span className="cauldron-dock__empty">{study.cauldron.dropHere}</span>
              )}
            </li>
          ))}
        </ul>
        <div className="cauldron-dock__result" aria-live="polite">
          {!a && <p>{study.cauldron.hint}</p>}
          {a && !b && <p>{study.cauldron.one}</p>}
          {result && result.length > 0 && (
            <>
              <p className="cauldron-dock__brewing">{study.cauldron.brewing}</p>
              <p className="cauldron-dock__project">{projectNames(result).join(' · ')}</p>
              <a href={hrefs.chapter('pirate')} className="cauldron-dock__link">
                <Icon name="arrow-right" size={15} />
                {study.cauldron.voyage}
              </a>
            </>
          )}
          {result && result.length === 0 && <p>{study.cauldron.fizzle}</p>}
        </div>
        {a && (
          <button type="button" className="cauldron-dock__clear" onClick={onClear}>
            {study.cauldron.clear}
          </button>
        )}
      </section>
      <button
        type="button"
        className={`cauldron-dock__pot ${result && result.length > 0 ? 'is-success' : ''}`}
        aria-expanded={open}
        aria-label={`${study.cauldron.open} (${ingredients.length}/2)`}
        onClick={() => onToggle(!open)}
      >
        <Cauldron color={color} />
        {ingredients.length > 0 && (
          <span className="cauldron-dock__count" aria-hidden="true">
            {ingredients.length}
          </span>
        )}
      </button>
    </div>
  );
}
