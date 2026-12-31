import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

interface ContactValues {
  email: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactValues, string>>;
type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

const EMPTY_VALUES: ContactValues = { email: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_MESSAGE_LENGTH = 10;

const validate = ({ email, message }: ContactValues): ContactErrors => {
  const errors: ContactErrors = {};
  if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Ingresá un email válido.';
  }
  if (message.trim().length < MIN_MESSAGE_LENGTH) {
    errors.message = `Escribí al menos ${MIN_MESSAGE_LENGTH} caracteres.`;
  }
  return errors;
};

const sendMessage = async (values: ContactValues): Promise<void> => {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
};

const ContactForm = () => {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const isSubmitting = status === 'submitting';

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus('submitting');
    try {
      await sendMessage(values);
      setValues(EMPTY_VALUES);
      setStatus('success');
    } catch {
      // Los valores se conservan para que el usuario pueda reintentar
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <fieldset disabled={isSubmitting}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          aria-invalid={Boolean(errors.email)}
          aria-describedby="email-error"
        />
        <p id="email-error">{errors.email}</p>

        <label htmlFor="message">Mensaje</label>
        <textarea
          id="message"
          name="message"
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby="message-error"
        />
        <p id="message-error">{errors.message}</p>

        <button type="submit">{isSubmitting ? 'Enviando…' : 'Enviar'}</button>
      </fieldset>

      {status === 'success' && <p role="status">¡Mensaje enviado!</p>}
      {status === 'error' && (
        <p role="alert">No pudimos enviar el mensaje. Probá de nuevo.</p>
      )}
    </form>
  );
};

export default ContactForm;
