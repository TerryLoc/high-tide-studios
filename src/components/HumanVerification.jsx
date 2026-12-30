import { useEffect, useRef, useState } from 'react';
import { siteConfig } from '../config/site';

let recaptchaScript;

function loadRecaptcha() {
  if (window.grecaptcha?.render) return Promise.resolve(window.grecaptcha);
  if (!recaptchaScript) {
    recaptchaScript = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://www.google.com/recaptcha/api.js?render=explicit';
      script.async = true;
      script.onload = () => {
        if (window.grecaptcha?.render) resolve(window.grecaptcha);
        else reject(new Error('reCAPTCHA did not initialize'));
      };
      script.onerror = () => reject(new Error('Failed to load reCAPTCHA'));
      document.head.appendChild(script);
    }).catch((error) => {
      recaptchaScript = null;
      throw error;
    });
  }
  return recaptchaScript;
}

export default function HumanVerification({ onChange, error }) {
  const containerRef = useRef(null);
  const [loadError, setLoadError] = useState(false);
  const siteKey = process.env.REACT_APP_RECAPTCHA_SITE_KEY;

  useEffect(() => {
    if (!siteKey) {
      setLoadError(true);
      return;
    }

    let active = true;
    let recaptchaApi;
    let widgetId;
    const container = containerRef.current;
    const widget = document.createElement('div');
    container.appendChild(widget);

    loadRecaptcha()
      .then((recaptcha) => {
        if (!active) return;
        recaptchaApi = recaptcha;
        widgetId = recaptcha.render(widget, {
          sitekey: siteKey,
          theme: 'dark',
          callback: (token) => {
            if (active) onChange(token);
          },
          'expired-callback': () => {
            if (active) onChange('');
          },
          'error-callback': () => {
            if (!active) return;
            onChange('');
            setLoadError(true);
          },
        });
      })
      .catch((loadFailure) => {
        console.error('Human verification failed to load:', loadFailure);
        if (active) setLoadError(true);
      });

    return () => {
      active = false;
      if (widgetId !== undefined) recaptchaApi.reset(widgetId);
      widget.remove();
    };
  }, [onChange, siteKey]);

  return (
    <div>
      <div className="ht-human-verification-widget" ref={containerRef} />
      {loadError && (
        <p className="ht-field-error" role="alert">
          Human verification is unavailable. Please refresh the page or email us
          at {siteConfig.contact.email}.
        </p>
      )}
      {error && !loadError && (
        <p className="ht-field-error" role="alert">{error}</p>
      )}
    </div>
  );
}
