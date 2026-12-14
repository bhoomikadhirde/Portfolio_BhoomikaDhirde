import { useId, useState, type ChangeEvent, type FormEvent } from 'react';
import { identity, ui } from '../../../data/content';
import { warmUpContact, isFormConfigured, sendContact, validateContact, type ContactErrors, type ContactFields } from '../../../lib/contactForm';

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'not-configured';

const emptyFields: ContactFields = { name: '', email: '', message: '', company: '' };

export function ContactForm() {
  const uid = useId();
  const [fields, setFields] = useState<ContactFields>(emptyFields);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>('idle');

  const update = (key: keyof ContactFields) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = event.target.value;
    setFields((current) => ({ ...current, [key]: value }));
    // Clear a field's error as soon as the visitor edits it.
    if (key !== 'company' && errors[key]) setErrors((current) => ({ ...current, [key]: false }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validateContact(fields);
    setErrors(found);
    if (Object.values(found).some(Boolean)) {
      const firstInvalid = (['name', 'email', 'message'] as const).find((key) => found[key]);
      if (firstInvalid) document.getElementById(`${uid}-${firstInvalid}`)?.focus();
      return;
    }
    if (!isFormConfigured()) {
      setStatus('not-configured');
      return;
    }
    setStatus('sending');
    const result = await sendContact(fields);
    if (result === 'sent' || result === 'spam') {
      setStatus('sent');
      setFields(emptyFields);
    } else {
      setStatus(result === 'not-configured' ? 'not-configured' : 'error');
    }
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
      <p id={`${uid}-${key}-error`} className="pro-form__error">
        {ui.form.errors[key]}
      </p>
    ) : null;

  return (
    <form className="pro-form" onSubmit={onSubmit} onFocus={warmUpContact} noValidate>
      <div className="pro-form__row">
        <div className="pro-form__field">
          <label htmlFor={`${uid}-name`}>{ui.form.name}</label>
          <input type="text" autoComplete="name" required {...fieldProps('name')} />
          {fieldError('name')}
        </div>
        <div className="pro-form__field">
          <label htmlFor={`${uid}-email`}>{ui.form.email}</label>
          <input type="email" autoComplete="email" required {...fieldProps('email')} />
          {fieldError('email')}
        </div>
      </div>
      <div className="pro-form__field">
        <label htmlFor={`${uid}-message`}>{ui.form.message}</label>
        <textarea rows={5} required {...fieldProps('message')} />
        {fieldError('message')}
      </div>

      {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
      <div className="pro-form__trap" aria-hidden="true">
        <label htmlFor={`${uid}-company`}>Company</label>
        <input id={`${uid}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" value={fields.company} onChange={update('company')} />
      </div>

      <div className="pro-form__footer">
        <button type="submit" className="pro-btn pro-btn--primary" disabled={status === 'sending'}>
          {status === 'sending' ? ui.form.sending : ui.form.send}
        </button>
        <div className="pro-form__status" role="status" aria-live="polite">
          {status === 'sent' && <p className="pro-form__success">{ui.form.success}</p>}
          {status === 'error' && (
            <p className="pro-form__error">
              {ui.form.error} <a href={`mailto:${identity.email}`}>{identity.email}</a>
            </p>
          )}
          {status === 'not-configured' && (
            <p className="pro-form__error">
              {ui.form.notConfigured} <a href={`mailto:${identity.email}`}>{identity.email}</a>
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
