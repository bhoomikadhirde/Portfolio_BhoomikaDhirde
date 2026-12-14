import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { identity, lanternNight, ui } from '../../data/content';
import { warmUpContact, isFormConfigured, sendContact, validateContact, type ContactErrors, type ContactFields } from '../../lib/contactForm';
import { playSfx, triggerAmbience } from '../../components/Audio/audioManager';
import { Flame } from './art/Night';

/** writing → sending → (folding → lit → flying) → sent. Errors keep the paper on the table. */
type Phase = 'writing' | 'sending' | 'folding' | 'lit' | 'flying' | 'sent' | 'error' | 'not-configured';

const EMPTY: ContactFields = { name: '', email: '', message: '', company: '' };
const FOLD_MS = 650;
const LIGHT_MS = 750;
const FLY_MS = 2600;

const copy = lanternNight;

export function LanternForm({ calm }: { readonly calm: boolean }) {
  const uid = useId();
  const [fields, setFields] = useState<ContactFields>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [phase, setPhase] = useState<Phase>('writing');
  const timers = useRef<number[]>([]);
  const sentRef = useRef<HTMLHeadingElement>(null);
  const focusSent = useRef(false);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  useEffect(() => {
    if (phase === 'sent' && focusSent.current) {
      focusSent.current = false;
      sentRef.current?.focus({ preventScroll: true });
    }
  }, [phase]);

  const later = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const update = (key: keyof ContactFields) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = event.target.value;
    setFields((current) => ({ ...current, [key]: value }));
    if (key !== 'company' && errors[key]) setErrors((current) => ({ ...current, [key]: false }));
    if (phase === 'error' || phase === 'not-configured') setPhase('writing');
  };

  /** The paper folds into a lantern, lights up and floats away into the sky. */
  const release = () => {
    focusSent.current = true;
    if (calm) {
      setPhase('sent');
      return;
    }
    setPhase('folding');
    playSfx('parchment');
    later(FOLD_MS, () => {
      setPhase('lit');
      playSfx('sparkle');
    });
    later(FOLD_MS + LIGHT_MS, () => {
      setPhase('flying');
      playSfx('whoosh');
      triggerAmbience('release');
    });
    later(FOLD_MS + LIGHT_MS + FLY_MS, () => setPhase('sent'));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validateContact(fields);
    setErrors(found);
    if (Object.values(found).some(Boolean)) {
      const first = (['name', 'email', 'message'] as const).find((key) => found[key]);
      if (first) document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    if (!isFormConfigured()) {
      setPhase('not-configured');
      return;
    }
    setPhase('sending');
    const result = await sendContact(fields);
    if (result === 'sent' || result === 'spam') {
      setFields(EMPTY);
      release();
    } else {
      setPhase(result === 'not-configured' ? 'not-configured' : 'error');
    }
  };

  const again = () => {
    setPhase('writing');
    later(30, () => document.getElementById(`${uid}-name`)?.focus());
  };

  const fieldProps = (key: 'name' | 'email' | 'message') => ({
    id: `${uid}-${key}`,
    name: key,
    value: fields[key],
    onChange: update(key),
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `${uid}-${key}-error` : undefined,
  });

  const fieldError = (key: 'name' | 'email' | 'message') =>
    errors[key] ? (
      <p id={`${uid}-${key}-error`} className="paper__error">
        {ui.form.errors[key]}
      </p>
    ) : null;

  if (phase === 'sent') {
    return (
      <div className="lantern-sent">
        <h3 ref={sentRef} className="lantern-sent__title" tabIndex={-1}>
          {copy.sent.title}
        </h3>
        <p className="lantern-sent__text" role="status">
          {ui.form.success}
        </p>
        <button type="button" className="lantern-btn lantern-btn--soft" onClick={again}>
          {copy.sent.again}
        </button>
      </div>
    );
  }

  const busy = phase === 'sending' || phase === 'folding' || phase === 'lit' || phase === 'flying';

  return (
    <div className={`paper-lantern paper-lantern--${phase}`}>
      <span className="paper-lantern__glow" aria-hidden="true" />
      <form className="paper" onSubmit={onSubmit} onFocus={warmUpContact} noValidate inert={busy && phase !== 'sending'} aria-labelledby={`${uid}-title`}>
        <h3 id={`${uid}-title`} className="paper__title">
          {copy.form.title}
        </h3>
        <p className="paper__hint">{copy.form.hint}</p>

        <div className="paper__field">
          <label htmlFor={`${uid}-name`}>{ui.form.name}</label>
          <input type="text" autoComplete="name" required {...fieldProps('name')} />
          {fieldError('name')}
        </div>
        <div className="paper__field">
          <label htmlFor={`${uid}-email`}>{ui.form.email}</label>
          <input type="email" autoComplete="email" required {...fieldProps('email')} />
          {fieldError('email')}
        </div>
        <div className="paper__field">
          <label htmlFor={`${uid}-message`}>{ui.form.message}</label>
          <textarea rows={4} required {...fieldProps('message')} />
          {fieldError('message')}
        </div>

        {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
        <div className="paper__trap" aria-hidden="true">
          <label htmlFor={`${uid}-company`}>Company</label>
          <input id={`${uid}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" value={fields.company} onChange={update('company')} />
        </div>

        <button type="submit" className="lantern-btn" disabled={busy}>
          {phase === 'sending' ? ui.form.sending : copy.form.send}
        </button>

        <div className="paper__status" role="status" aria-live="polite">
          {phase === 'error' && (
            <p className="paper__error">
              {ui.form.error} <a href={`mailto:${identity.email}`}>{identity.email}</a>
            </p>
          )}
          {phase === 'not-configured' && (
            <p className="paper__error">
              {ui.form.notConfigured} <a href={`mailto:${identity.email}`}>{identity.email}</a>
            </p>
          )}
        </div>
      </form>
      <span className="paper-lantern__ring" aria-hidden="true" />
      <span className="paper-lantern__flame" aria-hidden="true">
        <Flame />
      </span>
    </div>
  );
}
