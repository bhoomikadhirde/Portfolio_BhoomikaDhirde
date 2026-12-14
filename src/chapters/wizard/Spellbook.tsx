import { useState, type ReactNode } from 'react';
import { study } from '../../data/content';
import { playSfx, triggerAmbience } from '../../components/Audio/audioManager';
import { Icon } from '../../components/Icon';
import { Lectern } from './art/Props';

const SIGIL_COLORS = ['#e5b84b', '#2ec4b6', '#b59bff', '#3ee0a0', '#ff7a45'] as const;

/** A small invented sigil for each spell page: rings and runes, never a real crest. */
function Sigil({ index }: { readonly index: number }) {
  const color = SIGIL_COLORS[index % SIGIL_COLORS.length] ?? '#e5b84b';
  const points = index + 3;
  const star = Array.from({ length: points * 2 }, (_, i) => {
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? 14 : 30;
    return `${(50 + Math.cos(a) * r).toFixed(1)},${(50 + Math.sin(a) * r).toFixed(1)}`;
  }).join(' ');
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="sigil">
      <circle cx="50" cy="50" r="44" fill="none" stroke={color} strokeWidth="1.6" />
      <circle cx="50" cy="50" r="38" fill="none" stroke={color} strokeWidth="0.8" strokeDasharray="3 4" />
      <polygon points={star} fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.4" />
      <circle cx="50" cy="50" r="5" fill={color} />
    </svg>
  );
}

/** The spellbook on its lectern: core concepts as invented spells; pages turn on click. */
export function Spellbook({ wand }: { readonly wand: ReactNode }) {
  const [page, setPage] = useState(0);
  const spells = study.spellbook.spells;
  const spell = spells[page];
  const total = spells.length;

  const turn = (to: number) => {
    if (to < 0 || to >= total) return;
    setPage(to);
    triggerAmbience('rustle');
    playSfx('pageTurn');
  };

  return (
    <div className="spellbook">
      <h3 className="spellbook__title">
        {study.spellbook.title}
        <span>{study.spellbook.subtitle}</span>
      </h3>
      <div className="spellbook__stand">
        <div className="spellbook__book">
          <div className="spellbook__page spellbook__page--left">
            <Sigil index={page} />
            <p className="spellbook__concept">{spell?.concept}</p>
          </div>
          <div className="spellbook__page spellbook__page--right" key={page} aria-live="polite">
            <h4 className="spellbook__name">{spell?.name}</h4>
            <p className="spellbook__words">{spell?.words}</p>
            <p className="spellbook__text">{spell?.text}</p>
          </div>
        </div>
        <div className="spellbook__lectern">
          <Lectern />
        </div>
        {wand}
      </div>
      <div className="spellbook__nav">
        <button type="button" className="spellbook__turn" onClick={() => turn(page - 1)} disabled={page === 0} aria-label={study.spellbook.prev}>
          <Icon name="arrow-left" size={18} />
        </button>
        <span className="spellbook__count">
          {study.spellbook.page.replace('{n}', String(page + 1)).replace('{total}', String(total))}
        </span>
        <button type="button" className="spellbook__turn" onClick={() => turn(page + 1)} disabled={page === total - 1} aria-label={study.spellbook.next}>
          <Icon name="arrow-right" size={18} />
        </button>
      </div>
    </div>
  );
}
