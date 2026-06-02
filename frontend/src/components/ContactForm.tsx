import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { ContactPayload } from '../types/contact';
import { submitContact, improveContactMessage } from '../api/contactApi';
import { contactSchema } from '@shared/contactSchema';
import { CONTENT } from '../data/landingContent';

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    trigger,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactPayload>({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
  });

  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  const CF = CONTENT.contactForm;
  const commentValue = watch('comment');

  const clearStatus = () => {
    setServerError('');
    setSuccess(false);
    setAiError('');
  };

  const handleAiImprove = async () => {
    const text = commentValue?.trim() || '';
    if (text.length < 10) {
      setAiError(CF.validation.commentMin);
      return;
    }

    setAiError('');
    setAiLoading(true);
    try {
      const { text: improved } = await improveContactMessage(text);
      setValue('comment', improved, { shouldValidate: true });
    } catch (err) {
      setAiError(CF.aiError);
    } finally {
      setAiLoading(false);
    }
  };

  const onSubmit = async (data: ContactPayload) => {
    clearStatus();
    try {
      await submitContact(data);
      setSuccess(true);
      reset();
    } catch (err) {
      setServerError(err instanceof Error ? err.message : CF.error.default);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="section-header">
        <h2 className="section-title">
          {CF.title}<span className="gradient-text">{CF.titleHighlight}</span>
        </h2>
        <p className="section-sub">{CF.subtitle}</p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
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
              disabled={isSubmitting}
              {...register('name', { onChange: clearStatus })}
            />
            {errors.name?.message && (
              <span className="form-error">{errors.name.message}</span>
            )}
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
              disabled={isSubmitting}
              {...register('phone', { onChange: () => { clearStatus(); trigger('phone'); } })}
            />
            {errors.phone?.message && (
              <span className="form-error">{errors.phone.message}</span>
            )}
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
            disabled={isSubmitting}
            {...register('email', { onChange: clearStatus })}
          />
          {errors.email?.message && (
            <span className="form-error">{errors.email.message}</span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="cf-comment">
            {CF.fields.comment.label}
          </label>
          <div className="form-textarea-wrapper">
            <textarea
              id="cf-comment"
              className={`form-textarea${errors.comment ? ' form-input--error' : ''}`}
              placeholder={CF.fields.comment.placeholder}
              rows={5}
              disabled={isSubmitting}
              {...register('comment', { onChange: clearStatus })}
            />
            <button
              type="button"
              className="btn btn--secondary ai-helper-btn"
              onClick={handleAiImprove}
              disabled={isSubmitting || aiLoading}
            >
              {aiLoading ? (
                <>
                  <span className="spinner" />
                  {CF.aiImproving}
                </>
              ) : (
                CF.aiImprove
              )}
            </button>
          </div>
          {errors.comment?.message && (
            <span className="form-error">{errors.comment.message}</span>
          )}
          {aiError && (
            <span className="form-error">{aiError}</span>
          )}
        </div>

        {success && (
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

        {serverError && (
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
          disabled={isSubmitting}
        >
          {isSubmitting ? (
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
