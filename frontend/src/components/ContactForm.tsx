import { useState, type FormEvent } from 'react';
import type { ContactPayload } from '../types/contact';
import { submitContact } from '../api/contactApi';
import { CONTENT } from '../data/landingContent';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

interface FieldErrors {
  name?: string;
  phone?: string;
  email?: string;
  comment?: string;
}

const INITIAL: ContactPayload = { name: '', phone: '', email: '', comment: '' };
const V = CONTENT.contactForm.validation;

function validate(data: ContactPayload): FieldErrors {
  const errors: FieldErrors = {};
  const trimmed = {
    name: data.name.trim(),
    phone: data.phone.trim(),
    email: data.email.trim(),
    comment: data.comment.trim(),
  };

  if (trimmed.name.length < 2) {
    errors.name = V.nameMin;
  }
  if (trimmed.phone.length < 6) {
    errors.phone = V.phoneMin;
  }
  if (!trimmed.email.includes('@') || trimmed.email.length < 5) {
    errors.email = V.emailInvalid;
  }
  if (trimmed.comment.length < 10) {
    errors.comment = V.commentMin;
  }

  return errors;
}

export default function ContactForm() {
  const [form, setForm] = useState<ContactPayload>(INITIAL);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [serverError, setServerError] = useState('');

  const CF = CONTENT.contactForm;

  const handleChange = (field: keyof ContactPayload, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setServerError('');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const trimmed: ContactPayload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      comment: form.comment.trim(),
    };

    const fieldErrors = validate(trimmed);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setServerError('');
    setStatus('loading');

    try {
      await submitContact(trimmed);
      setStatus('success');
      setForm(INITIAL);
    } catch (err) {
      const message = err instanceof Error ? err.message : CF.error.default;
      setServerError(message);
      setStatus('error');
    }
  };

  const isDisabled = status === 'loading';

  return (
    <section id="contact" className="section">
      <div className="section-header">
        <h2 className="section-title">
          {CF.title}<span className="gradient-text">{CF.titleHighlight}</span>
        </h2>
        <p className="section-sub">{CF.subtitle}</p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="cf-name">
              {CF.fields.name.label}
            </label>
            <input
              id="cf-name"
              className={`form-input${errors.name ? ' form-input--error' : ''}`}
              type="text"
              placeholder={CF.fields.name.placeholder}
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              disabled={isDisabled}
            />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="cf-phone">
              {CF.fields.phone.label}
            </label>
            <input
              id="cf-phone"
              className={`form-input${errors.phone ? ' form-input--error' : ''}`}
              type="text"
              placeholder={CF.fields.phone.placeholder}
              value={form.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              disabled={isDisabled}
            />
            {errors.phone && <span className="form-error">{errors.phone}</span>}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="cf-email">
            {CF.fields.email.label}
          </label>
          <input
            id="cf-email"
            className={`form-input${errors.email ? ' form-input--error' : ''}`}
            type="email"
            placeholder={CF.fields.email.placeholder}
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            disabled={isDisabled}
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="cf-comment">
            {CF.fields.comment.label}
          </label>
          <textarea
            id="cf-comment"
            className={`form-textarea${errors.comment ? ' form-input--error' : ''}`}
            placeholder={CF.fields.comment.placeholder}
            rows={5}
            value={form.comment}
            onChange={(e) => handleChange('comment', e.target.value)}
            disabled={isDisabled}
          />
          {errors.comment && <span className="form-error">{errors.comment}</span>}
        </div>

        {status === 'success' && (
          <div className="form-success">
            <svg className="form-success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <div className="form-success-text">
              <strong>{CF.success.title}</strong>
              <span>{CF.success.detail}</span>
            </div>
          </div>
        )}

        {status === 'error' && serverError && (
          <div className="form-server-error">
            <svg className="form-error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span>{serverError}</span>
          </div>
        )}

        <button
          className="btn btn--primary btn--submit"
          type="submit"
          disabled={isDisabled}
        >
          {isDisabled ? (
            <>
              <span className="spinner" />
              {CF.submitting}
            </>
          ) : (
            <>
              {CF.submit}
              <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </>
          )}
        </button>
      </form>
    </section>
  );
}
