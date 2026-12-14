/**
 * DEVELOPMENT ONLY. A small panel to review the fairy and every generated sound.
 * MagicalPage imports it behind `import.meta.env.DEV`, so production builds never include it.
 */
import { useState } from 'react';
import { playSfx, setAmbience, setAmbienceParam, setMuted, triggerAmbience, type AmbienceId } from '../components/Audio/audioManager';
import { AMBIENCE_IDS } from '../components/Audio/ambience/registry';
import type { SfxName } from '../components/Audio/synth';
import { useAudio } from '../components/Audio/useAudio';
import { fairy, type Placement } from '../components/Fairy/fairyController';
import { FAIRY_OUTFITS } from '../components/Fairy/outfits';
import { useFairy } from '../components/Fairy/useFairy';
import './fairy-lab.css';

const SFX: readonly SfxName[] = ['chime', 'sparkle', 'whoosh', 'arrive', 'collect', 'burst', 'pageTurn', 'parchment', 'sealCrack', 'cordRelease', 'bookOpen'];
type Param = 'dusk' | 'stream' | 'underwater' | 'storm' | 'cave' | 'night';
const EVENTS: Partial<Record<AmbienceId, readonly string[]>> = {
  about: ['pen'],
  forest: ['owl'],
  pirate: ['cannon', 'thunder'],
  wizard: ['chime', 'bubble', 'rustle'],
  garden: ['bloom'],
  contact: ['release'],
};
const PARAMS_FOR: Partial<Record<AmbienceId, readonly Param[]>> = {
  forest: ['dusk', 'stream'],
  pirate: ['underwater', 'storm', 'cave', 'night'],
};
const TARGETS: readonly { label: string; selector: string; placement: Placement }[] = [
  { label: 'Page title', selector: '#invite-title', placement: 'top-right' },
  { label: 'Greeting', selector: '.speech-bubble', placement: 'top-left' },
  { label: 'Page seal', selector: '.page-seal', placement: 'top' },
  { label: 'Sound button', selector: '.book-controls button:last-of-type', placement: 'left' },
];

export default function FairyLab() {
  const [open, setOpen] = useState(false);
  const [ambience, setLabAmbience] = useState<AmbienceId | 'none'>('book');
  const [values, setValues] = useState<Record<string, number>>({});
  const { state, outfit } = useFairy();
  const audio = useAudio();

  if (!open) {
    return (
      <button type="button" className="fairy-lab__toggle" onClick={() => setOpen(true)}>
        Fairy lab
      </button>
    );
  }

  const chooseAmbience = (id: AmbienceId | 'none') => {
    setLabAmbience(id);
    setValues({});
    setAmbience(id === 'none' ? null : id);
  };

  const randomSpot = () => {
    void fairy.flyTo({ x: 80 + Math.random() * (window.innerWidth - 160), y: 80 + Math.random() * (window.innerHeight - 200) });
  };

  return (
    <aside className="fairy-lab" aria-label="Fairy lab (development only)">
      <header className="fairy-lab__head">
        <strong>Fairy lab</strong>
        <span className="fairy-lab__tag">dev only</span>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close fairy lab">
          ×
        </button>
      </header>

      <section>
        <h2>Fairy · {state}</h2>
        <div className="fairy-lab__row">
          {FAIRY_OUTFITS.map((name) => (
            <button key={name} type="button" aria-pressed={outfit === name} onClick={() => fairy.setOutfit(name)}>
              {name}
            </button>
          ))}
        </div>
        <div className="fairy-lab__row">
          <button type="button" onClick={randomSpot}>
            Fly somewhere
          </button>
          {TARGETS.map((t) => (
            <button key={t.label} type="button" onClick={() => void fairy.perch(t.selector, t.placement)}>
              Perch: {t.label}
            </button>
          ))}
          <button type="button" onClick={() => void fairy.orbit('.book')}>
            Circle the book
          </button>
          <button type="button" onClick={() => fairy.burst()}>
            Sparkle burst
          </button>
          <button type="button" onClick={() => void fairy.reset()}>
            Reset
          </button>
          <button type="button" onClick={() => (state === 'hidden' ? fairy.appear() : fairy.hide())}>
            {state === 'hidden' ? 'Appear' : 'Hide'}
          </button>
        </div>
        <p className="fairy-lab__hint">Tip: click the fairy 5 times quickly for the easter egg.</p>
      </section>

      <section>
        <h2>Sound · {audio.muted ? 'off' : 'on'}</h2>
        {audio.muted && (
          <button type="button" className="fairy-lab__primary" onClick={() => setMuted(false)}>
            Turn sound on
          </button>
        )}
        <label className="fairy-lab__field">
          Ambience
          <select value={ambience} onChange={(e) => chooseAmbience(e.target.value as AmbienceId | 'none')}>
            <option value="none">none</option>
            {AMBIENCE_IDS.map((id) => (
              <option key={id} value={id}>
                {id}
              </option>
            ))}
          </select>
        </label>
        {ambience !== 'none' &&
          (PARAMS_FOR[ambience] ?? []).map((key) => (
            <label key={key} className="fairy-lab__field">
              {key}
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={values[key] ?? 0}
                onChange={(e) => {
                  const value = Number(e.target.value);
                  setValues((prev) => ({ ...prev, [key]: value }));
                  setAmbienceParam(key, value);
                }}
              />
            </label>
          ))}
        {ambience !== 'none' && (
          <div className="fairy-lab__row">
            {(EVENTS[ambience] ?? []).map((event) => (
              <button key={event} type="button" onClick={() => triggerAmbience(event)}>
                {event}
              </button>
            ))}
          </div>
        )}
        <h3>Effects</h3>
        <div className="fairy-lab__row">
          {SFX.map((name) => (
            <button key={name} type="button" onClick={() => playSfx(name)}>
              {name}
            </button>
          ))}
        </div>
      </section>
    </aside>
  );
}
