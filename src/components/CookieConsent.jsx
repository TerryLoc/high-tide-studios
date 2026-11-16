import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';

const COOKIE_CONSENT_KEY = 'hts_cookie_consent';
const COOKIE_CONSENT_VERSION = '2026-11-16';

const createConsent = (media, marketing = false) => ({
  version: COOKIE_CONSENT_VERSION,
  essential: true,
  media,
  marketing,
  updatedAt: new Date().toISOString(),
  expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
});

const readConsent = () => {
  try {
    const stored = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!stored) return null;

    const parsed = JSON.parse(stored);
    if (
      parsed?.version === COOKIE_CONSENT_VERSION &&
      typeof parsed.media === 'boolean' &&
      typeof parsed.marketing === 'boolean' &&
      parsed.expiresAt &&
      new Date(parsed.expiresAt) > new Date()
    ) {
      return parsed;
    }
  } catch {
    return null;
  }

  return null;
};

const saveConsent = (media, marketing) => {
  const consent = createConsent(media, marketing);
  localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(consent));
  window.dispatchEvent(
    new CustomEvent('hts:cookie-consent-updated', { detail: consent }),
  );
  return consent;
};

/**
 * Collects and remembers consent for optional media and marketing features.
 */
export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [mediaAllowed, setMediaAllowed] = useState(
    () => readConsent()?.media ?? false,
  );
  const [marketingAllowed, setMarketingAllowed] = useState(
    () => readConsent()?.marketing ?? false,
  );

  useEffect(() => {
    if (!readConsent()) {
      const timer = setTimeout(() => setShowBanner(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const openPreferences = (event) => {
      const saved = readConsent();
      setMediaAllowed(Boolean(event.detail?.category === 'media' || saved?.media));
      setMarketingAllowed(saved?.marketing ?? false);
      setShowSettings(true);
      setShowBanner(true);
    };
    window.addEventListener('hts:open-cookie-preferences', openPreferences);
    return () =>
      window.removeEventListener(
        'hts:open-cookie-preferences',
        openPreferences,
      );
  }, []);

  const handleAcceptAll = useCallback(() => {
    saveConsent(true, true);
    setShowBanner(false);
    setShowSettings(false);
  }, []);

  const handleEssentialOnly = useCallback(() => {
    saveConsent(false, false);
    setShowBanner(false);
    setShowSettings(false);
  }, []);

  const handleSavePreferences = useCallback(() => {
    saveConsent(mediaAllowed, marketingAllowed);
    setShowBanner(false);
    setShowSettings(false);
  }, [mediaAllowed, marketingAllowed]);

  const handleCustomize = useCallback(() => {
    setShowSettings(true);
  }, []);

  if (!showBanner) return null;

  return (
    <div
      className="cookie-consent"
      role="dialog"
      aria-label="Cookie consent"
      aria-describedby="cookie-consent-description"
      aria-modal="false">
      <div className="container">
        <div className="cookie-consent-content">
          <div className="cookie-consent-text">
            <p id="cookie-consent-description" className="mb-2">
              Essential browser storage remembers your choice. You can choose
              whether to load embedded media and the Meta Pixel for advertising
              measurement.{' '}
              <Link to="/privacy/" className="cookie-consent-link">
                Learn more
              </Link>
            </p>
            <p className="cookie-consent-note mb-0">
              YouTube and Google Maps are loaded only after media consent and
              your request. The Meta Pixel is loaded only after marketing
              consent.
            </p>
          </div>
          <div className="cookie-consent-buttons">
            {!showSettings ? (
              <>
                <button
                  onClick={handleEssentialOnly}
                  className="btn btn-outline-light btn-sm"
                  aria-label="Use essential storage only">
                  Essential only
                </button>
                <button
                  onClick={handleCustomize}
                  className="btn btn-outline-light btn-sm">
                  Customize
                </button>
                <button
                  onClick={handleAcceptAll}
                  className="btn btn-light btn-sm"
                  aria-label="Accept all optional cookies">
                  Accept all
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleEssentialOnly}
                  className="btn btn-outline-light btn-sm">
                  Essential only
                </button>
                <button
                  onClick={handleSavePreferences}
                  className="btn btn-outline-light btn-sm">
                  Save choices
                </button>
                <button
                  onClick={handleAcceptAll}
                  className="btn btn-light btn-sm">
                  Accept all
                </button>
              </>
            )}
          </div>
        </div>
        {showSettings && (
          <fieldset className="cookie-consent-options">
            <legend>Optional categories</legend>
            <label>
              <input type="checkbox" checked disabled />
              <span>
                <strong>Essential storage</strong>
                <small>Remembers your consent choice; always active.</small>
              </span>
            </label>
            <label>
              <input
                type="checkbox"
                checked={mediaAllowed}
                onChange={(event) => setMediaAllowed(event.target.checked)}
              />
              <span>
                <strong>Embedded media</strong>
                <small>
                  Allows YouTube videos and Google Maps to load when requested.
                </small>
              </span>
            </label>
            <label>
              <input
                type="checkbox"
                checked={marketingAllowed}
                onChange={(event) => setMarketingAllowed(event.target.checked)}
              />
              <span>
                <strong>Marketing</strong>
                <small>
                  Allows the Meta Pixel to measure advertising performance.
                </small>
              </span>
            </label>
          </fieldset>
        )}
      </div>

      <style>{`
        .cookie-consent {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          background: rgba(30, 30, 30, 0.95);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          padding: 1rem 0;
          z-index: 9999;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          animation: slideUp 0.3s ease-out;
        }

        @keyframes slideUp {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .cookie-consent-content {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }

        .cookie-consent-text {
          flex: 1;
          min-width: 280px;
          color: #fff;
          font-size: 0.9rem;
        }

        .cookie-consent-note {
          color: rgba(255, 255, 255, 0.72);
          font-size: 0.8rem;
        }

        .cookie-consent-link {
          color: var(--hts-accent-light, #d4bc7a);
          text-decoration: underline;
        }

        .cookie-consent-link:hover {
          color: #fff;
        }

        .cookie-consent-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          flex-shrink: 0;
        }

        .cookie-consent-options {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 0.75rem 1.5rem;
          margin: 1rem 0 0;
          padding: 1rem;
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #fff;
        }

        .cookie-consent-options legend {
          float: none;
          width: auto;
          margin: 0;
          padding: 0 0.4rem;
          color: var(--hts-accent-light, #d4bc7a);
          font-size: 0.85rem;
        }

        .cookie-consent-options label {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          cursor: pointer;
        }

        .cookie-consent-options input {
          margin-top: 0.25rem;
          accent-color: var(--hts-accent, #c9a959);
        }

        .cookie-consent-options strong,
        .cookie-consent-options small {
          display: block;
        }

        .cookie-consent-options small {
          margin-top: 0.15rem;
          color: rgba(255, 255, 255, 0.72);
        }

        .cookie-consent .btn-outline-light {
          border-color: rgba(255, 255, 255, 0.3);
        }

        .cookie-consent .btn-outline-light:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.5);
        }

        @media (max-width: 576px) {
          .cookie-consent-content {
            flex-direction: column;
            text-align: center;
          }

          .cookie-consent-buttons {
            width: 100%;
            justify-content: center;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cookie-consent {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}

/**
 * Utility function to check if user has allowed optional embedded media cookies
 * Can be used by other components to conditionally load tracking
 */
export function hasAcceptedCookies() {
  return readConsent()?.media === true;
}

export function hasAllowedMediaCookies() {
  return readConsent()?.media === true;
}

export function hasAllowedMarketingCookies() {
  return readConsent()?.marketing === true;
}
