import { useMemo, useState } from 'react';
import { weddingData } from '../data/weddingData';

export default function InviteLinkBuilder({ onClose }) {
  const [mode, setMode] = useState('single'); // 'single' | 'bulk'
  const [singleName, setSingleName] = useState('');
  const [bulkInput, setBulkInput] = useState('');
  const [copiedKey, setCopiedKey] = useState(null);

  const baseUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return `${window.location.origin}${window.location.pathname}`;
  }, []);

  const buildLink = (name) => {
    const trimmed = name.trim();
    if (!trimmed) return baseUrl;

    const separator = baseUrl.includes('?') ? '&' : '?';
    const params = new URLSearchParams();
    params.set('to', trimmed);
    return `${baseUrl}${separator}${params.toString()}`;
  };

  const singleLink = useMemo(() => buildLink(singleName), [singleName, baseUrl]);
  const displayLink = (link) => link.replace(/\+/g, ' ');

  const bulkGuests = useMemo(
    () =>
      bulkInput
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
    [bulkInput]
  );

  const buildTelegramShareUrl = (name, link) => {
    const guestGreeting = name.trim() ? `Dear ${name.trim()},` : 'Dear honored guest,';
    const message = [
      "You're Invited!",
      '',
      guestGreeting,
      '',
      'We are overjoyed to share the happiest day of our lives with the people who matter most to us.',
      'Please join us as we say "I do" and begin our new chapter together!',
      '',
      'Your presence would mean the world to us as we celebrate love, laughter, and forever.',
      '',
      'With love,',
      `${weddingData.groom} and ${weddingData.bride}`,
      '',
      'To view our E-invitation, please click on the link below:',
    ].join('\n');
    return `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(message)}`;
  };

  const copyLink = async (link, key) => {
    try {
      await navigator.clipboard.writeText(link);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      window.prompt('Copy invitation link:', link);
    }
  };

  const hasSingleName = singleName.trim().length > 0;

  return (
    <div
      className="link-builder-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="link-builder-card km-text" role="dialog" aria-modal="true" aria-label="បង្កើតតំណភ្ជាប់សម្រាប់ភ្ញៀវ">
        <button
          type="button"
          className="link-builder-close"
          onClick={() => onClose?.()}
          aria-label="បិទ"
          title="បិទ"
        >
          <i className="bi bi-x-lg" aria-hidden="true" />
        </button>

        <div className="link-builder-header">
          <h1 className="link-builder-title">
            <i className="bi bi-link-45deg" aria-hidden="true" />
            <span>បង្កើតតំណភ្ជាប់សម្រាប់ភ្ញៀវ</span>
          </h1>
          <p className="link-builder-subtitle">
            បញ្ចូលឈ្មោះភ្ញៀវដើម្បីបង្កើតតំណភ្ជាប់ដែលមានឈ្មោះរបស់ពួកគាត់ផ្ទាល់នៅលើសំបុត្រអញ្ជើញ
          </p>
        </div>

        <div className="link-builder-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'single'}
            className={`link-builder-tab ${mode === 'single' ? 'is-active' : ''}`}
            onClick={() => setMode('single')}
          >
            ភ្ញៀវម្នាក់ (Single Guest)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'bulk'}
            className={`link-builder-tab ${mode === 'bulk' ? 'is-active' : ''}`}
            onClick={() => setMode('bulk')}
          >
            បញ្ជីភ្ញៀវច្រើននាក់ (Bulk List)
          </button>
        </div>

        {mode === 'single' ? (
          <div className="link-builder-body">
            <label htmlFor="single-guest-name" className="link-builder-label">
              ឈ្មោះភ្ញៀវកិត្តិយស:
            </label>
            <input
              id="single-guest-name"
              type="text"
              className="link-builder-input"
              placeholder="ឧ. លោកពូ សុខា និងភរិយា ឬ Bong Dara"
              value={singleName}
              onChange={(e) => setSingleName(e.target.value)}
            />

            <div className="link-builder-output">
              <span className="link-builder-output__label">តំណភ្ជាប់ដែលបង្កើតបាន:</span>
              <span className="link-builder-output__url">{displayLink(singleLink)}</span>
            </div>

            <div className="link-builder-actions">
              <button
                type="button"
                className="link-builder-btn link-builder-btn--copy"
                disabled={!hasSingleName}
                onClick={() => copyLink(singleLink, 'single')}
              >
                <i className={`bi ${copiedKey === 'single' ? 'bi-check2' : 'bi-files'}`} aria-hidden="true" />
                <span>{copiedKey === 'single' ? 'បានចម្លង!' : 'ចម្លង Link'}</span>
              </button>

              <a
                href={hasSingleName ? buildTelegramShareUrl(singleName, singleLink) : undefined}
                target="_blank"
                rel="noreferrer"
                className={`link-builder-btn link-builder-btn--telegram ${!hasSingleName ? 'is-disabled' : ''}`}
                aria-disabled={!hasSingleName}
                onClick={(e) => {
                  if (!hasSingleName) e.preventDefault();
                }}
              >
                <i className="bi bi-send" aria-hidden="true" />
                <span>Telegram</span>
              </a>

              <a
                href={singleLink}
                target="_blank"
                rel="noreferrer"
                className="link-builder-btn link-builder-btn--preview"
              >
                <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
                <span>មើលសាកល្បង</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="link-builder-body">
            <label htmlFor="bulk-guest-names" className="link-builder-label">
              បញ្ជីឈ្មោះភ្ញៀវកិត្តិយស (មួយឈ្មោះក្នុងមួយជួរ):
            </label>
            <textarea
              id="bulk-guest-names"
              rows={4}
              className="link-builder-input link-builder-textarea"
              placeholder={'លោកពូ សុខា និងភរិយា\nBong Dara\nMs. Bopha & Family'}
              value={bulkInput}
              onChange={(e) => setBulkInput(e.target.value)}
            />

            {bulkGuests.length > 0 && (
              <div className="link-builder-bulk-list">
                {bulkGuests.map((name, idx) => {
                  const link = buildLink(name);
                  const key = `bulk-${idx}`;
                  return (
                    <div key={`${name}-${idx}`} className="link-builder-bulk-item">
                      <div className="link-builder-bulk-item__info">
                        <div className="link-builder-bulk-item__name">{name}</div>
                        <div className="link-builder-bulk-item__url">{displayLink(link)}</div>
                      </div>
                      <div className="link-builder-bulk-item__actions">
                        <button
                          type="button"
                          className="link-builder-btn link-builder-btn--copy link-builder-btn--sm"
                          onClick={() => copyLink(link, key)}
                        >
                          <i className={`bi ${copiedKey === key ? 'bi-check2' : 'bi-files'}`} aria-hidden="true" />
                          <span>{copiedKey === key ? 'បានចម្លង!' : 'ចម្លង Link'}</span>
                        </button>
                        <a
                          href={buildTelegramShareUrl(name, link)}
                          target="_blank"
                          rel="noreferrer"
                          className="link-builder-btn link-builder-btn--telegram link-builder-btn--sm"
                        >
                          <i className="bi bi-send" aria-hidden="true" />
                          <span>Telegram</span>
                        </a>
                        <a
                          href={link}
                          target="_blank"
                          rel="noreferrer"
                          className="link-builder-btn link-builder-btn--preview link-builder-btn--sm"
                        >
                          <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
                          <span>មើលសាកល្បង</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
