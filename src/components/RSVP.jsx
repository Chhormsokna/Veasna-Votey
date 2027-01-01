import { useEffect, useState } from 'react';
import { FloralCorner, Reveal, SectionHeading } from './Decorations';
import { rsvpStorageKey } from '../data/weddingData';

const emptyForm = { name: '', guests: '', attendance: '', message: '' };

function readResponses() {
  try {
    const raw = window.localStorage.getItem(rsvpStorageKey);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function RSVP({ t, lang, guestName = '' }) {
  const [form, setForm] = useState(() => ({ ...emptyForm, name: guestName }));
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [success, setSuccess] = useState(null);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    setSavedCount(readResponses().length);
  }, []);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
    setSubmitError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(null);

    const validationErrors = {};
    if (!form.name.trim()) validationErrors.name = t.rsvp.errorName;
    if (!form.guests) validationErrors.guests = t.rsvp.errorGuests;
    if (!form.attendance) validationErrors.attendance = t.rsvp.errorAttendance;

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const response = {
      name: form.name.trim(),
      guests: Number(form.guests),
      attendance: form.attendance,
      message: form.message.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      const existing = readResponses();
      const updated = [...existing, response];
      window.localStorage.setItem(rsvpStorageKey, JSON.stringify(updated));
      setSavedCount(updated.length);
      setSuccess(response);
      setForm(emptyForm);
      setErrors({});
    } catch {
      setSubmitError(t.rsvp.errorStorage);
    }
  };

  return (
    <section className="section rsvp-section" id="rsvp">
      <FloralCorner position="tr" />
      <FloralCorner position="bl" />

      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow={t.rsvp.eyebrow}
            title={t.rsvp.heading}
            subtitle={t.rsvp.subheading}
            lang={lang}
          />
        </Reveal>

        <div className="row justify-content-center mt-4">
          <div className="col-12 col-lg-8">
            <Reveal delay={120}>
              <div className="rsvp-card">
                <div className="rsvp-card__border" aria-hidden="true" />

                {success ? (
                  <div className="rsvp-success text-center" role="status">
                    <span className="rsvp-success__icon" aria-hidden="true">
                      <i className="bi bi-flower1" />
                    </span>
                    <h3 className={lang === 'km' ? 'km-text' : ''}>{t.rsvp.successTitle}</h3>
                    <p className={lang === 'km' ? 'km-text' : ''}>{t.rsvp.successBody}</p>
                    <p className="rsvp-success__name">{success.name}</p>
                    <button
                      type="button"
                      className="btn btn-luxury-outline"
                      onClick={() => setSuccess(null)}
                    >
                      {t.rsvp.another}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="row g-4">
                      <div className="col-12 col-md-6">
                        <label htmlFor="rsvp-name" className="form-label luxury-label">
                          {t.rsvp.nameLabel} <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="rsvp-name"
                          type="text"
                          className={`form-control luxury-input ${errors.name ? 'is-invalid' : ''}`}
                          placeholder={t.rsvp.namePlaceholder}
                          value={form.name}
                          onChange={(e) => updateField('name', e.target.value)}
                          autoComplete="name"
                          maxLength={100}
                          aria-invalid={Boolean(errors.name)}
                        />
                        {errors.name && <div className="luxury-error">{errors.name}</div>}
                      </div>

                      <div className="col-12 col-md-6">
                        <label htmlFor="rsvp-guests" className="form-label luxury-label">
                          {t.rsvp.guestsLabel} <span aria-hidden="true">*</span>
                        </label>
                        <select
                          id="rsvp-guests"
                          className={`form-select luxury-input ${errors.guests ? 'is-invalid' : ''}`}
                          value={form.guests}
                          onChange={(e) => updateField('guests', e.target.value)}
                          aria-invalid={Boolean(errors.guests)}
                        >
                          <option value="">—</option>
                          {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                            <option key={n} value={String(n)}>
                              {n}
                            </option>
                          ))}
                        </select>
                        {errors.guests && <div className="luxury-error">{errors.guests}</div>}
                      </div>

                      <div className="col-12">
                        <fieldset className="rsvp-fieldset">
                          <legend className="form-label luxury-label">
                            {t.rsvp.attendanceLabel} <span aria-hidden="true">*</span>
                          </legend>
                          <div className="row g-3">
                            <div className="col-12 col-sm-6">
                              <label
                                className={`attendance-option ${
                                  form.attendance === 'accept' ? 'is-selected' : ''
                                }`}
                              >
                                <input
                                  type="radio"
                                  name="attendance"
                                  value="accept"
                                  checked={form.attendance === 'accept'}
                                  onChange={(e) => updateField('attendance', e.target.value)}
                                />
                                <i className="bi bi-check-circle" aria-hidden="true" />
                                <span className={lang === 'km' ? 'km-text' : ''}>{t.rsvp.accept}</span>
                              </label>
                            </div>
                            <div className="col-12 col-sm-6">
                              <label
                                className={`attendance-option ${
                                  form.attendance === 'decline' ? 'is-selected' : ''
                                }`}
                              >
                                <input
                                  type="radio"
                                  name="attendance"
                                  value="decline"
                                  checked={form.attendance === 'decline'}
                                  onChange={(e) => updateField('attendance', e.target.value)}
                                />
                                <i className="bi bi-heart" aria-hidden="true" />
                                <span className={lang === 'km' ? 'km-text' : ''}>{t.rsvp.decline}</span>
                              </label>
                            </div>
                          </div>
                          {errors.attendance && (
                            <div className="luxury-error">{errors.attendance}</div>
                          )}
                        </fieldset>
                      </div>

                      <div className="col-12">
                        <label htmlFor="rsvp-message" className="form-label luxury-label">
                          {t.rsvp.messageLabel}
                        </label>
                        <textarea
                          id="rsvp-message"
                          className="form-control luxury-input"
                          rows={4}
                          placeholder={t.rsvp.messagePlaceholder}
                          value={form.message}
                          onChange={(e) => updateField('message', e.target.value)}
                          maxLength={600}
                        />
                      </div>
                    </div>

                    {submitError && (
                      <div className="rsvp-error-banner" role="alert">
                        <i className="bi bi-exclamation-circle" aria-hidden="true" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="text-center mt-4">
                      <button type="submit" className="btn btn-luxury btn-luxury--wide">
                        <i className="bi bi-envelope-heart" aria-hidden="true" />
                        <span>{t.rsvp.submit}</span>
                      </button>
                    </div>
                  </form>
                )}

                <p className={`rsvp-storage-note ${lang === 'km' ? 'km-text' : ''}`}>
                  <i className="bi bi-info-circle" aria-hidden="true" />
                  {t.rsvp.storageNotice}
                </p>
                {savedCount > 0 && (
                  <p className={`rsvp-saved-count ${lang === 'km' ? 'km-text' : ''}`}>
                    {savedCount} {t.rsvp.savedCount}
                  </p>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
