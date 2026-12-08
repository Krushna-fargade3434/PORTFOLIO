import { useState, useRef } from 'react';

const INITIAL = { name: '', email: '', subject: '', message: '' };

function Field({ id, label, error, children }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-small font-medium" style={{ color: 'var(--text-primary)' }}>
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="text-small" style={{ color: '#c0392b' }}>
          {error}
        </p>
      )}
    </div>
  );
}

const inputStyle = {
  background: 'var(--bg-page)',
  border: '1.5px solid var(--border)',
  borderRadius: 8,
  color: 'var(--text-primary)',
  fontSize: '0.9rem',
  padding: '0.6rem 0.9rem',
  width: '100%',
  outline: 'none',
  transition: 'border-color 0.2s',
};

function validate(values) {
  const errors = {};
  if (!values.name.trim())          errors.name    = 'Name is required.';
  if (!values.email.trim())         errors.email   = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
                                    errors.email   = 'Enter a valid email address.';
  if (!values.subject.trim())       errors.subject = 'Subject is required.';
  if (values.message.trim().length < 20)
                                    errors.message = 'Message must be at least 20 characters.';
  return errors;
}

/**
 * ContactForm — uses Web3Forms (https://web3forms.com/) for serverless email delivery.
 * Set VITE_WEB3FORMS_KEY in your .env file to your Web3Forms access key.
 * The key is public-facing by design (Web3Forms model); it only controls your inbox.
 * See .env.example for setup instructions.
 */
function ContactForm() {
  const [values, setValues]     = useState(INITIAL);
  const [errors, setErrors]     = useState({});
  const [status, setStatus]     = useState('idle'); // idle | loading | success | error
  const [submitting, setSubmitting] = useState(false);
  const lastSubmitTime          = useRef(0);

  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // Duplicate-submission guard: 30-second cooldown
    const now = Date.now();
    if (now - lastSubmitTime.current < 30_000) {
      setStatus('error');
      return;
    }

    const errs = validate(values);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    if (!accessKey) {
      setStatus('no-key');
      return;
    }

    setSubmitting(true);
    setStatus('loading');
    lastSubmitTime.current = now;

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          from_name: 'Portfolio Contact Form',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setValues(INITIAL);
        setErrors({});
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  }

  if (status === 'success') {
    return (
      <div
        className="rounded-xl border p-8 text-center"
        style={{ borderColor: 'var(--accent)', background: 'var(--card-bg)' }}
        role="status"
        aria-live="polite"
      >
        <p style={{ fontSize: '2rem' }}>✅</p>
        <p className="font-semibold mt-3" style={{ color: 'var(--text-primary)' }}>Message sent successfully!</p>
        <p className="text-small mt-2" style={{ color: 'var(--text-secondary)' }}>
          Thank you for reaching out. I'll get back to you as soon as possible.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="btn-secondary mt-5"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="card p-6 flex flex-col gap-5"
      aria-label="Contact form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full Name *" error={errors.name}>
          <input
            id="name" name="name" type="text"
            value={values.name} onChange={handleChange}
            placeholder="Recruiter Name"
            autoComplete="name"
            aria-required="true"
            aria-invalid={!!errors.name}
            style={{ ...inputStyle, borderColor: errors.name ? '#c0392b' : 'var(--border)' }}
            onFocus={(e) => { e.target.style.borderColor = 'var(--accent)'; }}
            onBlur={(e)  => { e.target.style.borderColor = errors.name ? '#c0392b' : 'var(--border)'; }}
          />
        </Field>

        <Field id="email" label="Email Address *" error={errors.email}>
          <input
            id="email" name="email" type="email"
            value={values.email} onChange={handleChange}
            placeholder="you@example.com"
            autoComplete="email"
            aria-required="true"
            aria-invalid={!!errors.email}
            style={{ ...inputStyle, borderColor: errors.email ? '#c0392b' : 'var(--border)' }}
            onFocus={(e) => { e.target.style.borderColor = 'var(--accent)'; }}
            onBlur={(e)  => { e.target.style.borderColor = errors.email ? '#c0392b' : 'var(--border)'; }}
          />
        </Field>
      </div>

      <Field id="subject" label="Subject *" error={errors.subject}>
        <input
          id="subject" name="subject" type="text"
          value={values.subject} onChange={handleChange}
          placeholder="Internship opportunity / Collaboration / Query"
          aria-required="true"
          aria-invalid={!!errors.subject}
          style={{ ...inputStyle, borderColor: errors.subject ? '#c0392b' : 'var(--border)' }}
          onFocus={(e) => { e.target.style.borderColor = 'var(--accent)'; }}
          onBlur={(e)  => { e.target.style.borderColor = errors.subject ? '#c0392b' : 'var(--border)'; }}
        />
      </Field>

      <Field id="message" label="Message *" error={errors.message}>
        <textarea
          id="message" name="message"
          rows={5}
          value={values.message} onChange={handleChange}
          placeholder="Describe your opportunity, project, or question..."
          aria-required="true"
          aria-invalid={!!errors.message}
          style={{ ...inputStyle, resize: 'vertical', borderColor: errors.message ? '#c0392b' : 'var(--border)' }}
          onFocus={(e) => { e.target.style.borderColor = 'var(--accent)'; }}
          onBlur={(e)  => { e.target.style.borderColor = errors.message ? '#c0392b' : 'var(--border)'; }}
        />
      </Field>

      {/* Status messages */}
      {status === 'error' && (
        <p role="alert" className="text-small rounded-lg px-3 py-2" style={{ color: '#c0392b', background: 'rgba(192,57,43,0.08)', border: '1px solid rgba(192,57,43,0.25)' }}>
          Something went wrong. Please try again or email me directly.
        </p>
      )}
      {status === 'no-key' && (
        <p role="alert" className="text-small rounded-lg px-3 py-2" style={{ color: 'var(--text-secondary)', background: 'var(--card-bg-alt)', border: '1px solid var(--border)' }}>
          Contact form is not yet configured. Please use the email link below.
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary"
        style={{ opacity: submitting ? 0.7 : 1, cursor: submitting ? 'not-allowed' : 'pointer' }}
        aria-busy={submitting}
      >
        {submitting ? 'Sending…' : 'Send Message ✉'}
      </button>
    </form>
  );
}

export default ContactForm;
