import { useEffect, useState } from 'react';
import { TERRY_L_MEDIA_URL } from '../config/redirect';

const REDIRECT_DELAY_SECONDS = 60;

export default function Home() {
  const [secondsRemaining, setSecondsRemaining] = useState(
    REDIRECT_DELAY_SECONDS,
  );

  useEffect(() => {
    document.title = 'High Tide Studios | Continuing with Terry L Media';

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        'content',
        'High Tide Studios has closed. Media production services continue with Terry L Media at terryloughran.com.',
      );
    }

    const countdown = window.setInterval(() => {
      setSecondsRemaining((seconds) => Math.max(0, seconds - 1));
    }, 1000);

    const redirect = window.setTimeout(() => {
      window.location.assign(TERRY_L_MEDIA_URL);
    }, REDIRECT_DELAY_SECONDS * 1000);

    return () => {
      window.clearInterval(countdown);
      window.clearTimeout(redirect);
    };
  }, []);

  return (
    <main className="closure-page">
      <div className="closure-glow" aria-hidden="true" />
      <section className="closure-card" aria-labelledby="closure-title">
        <p className="closure-eyebrow">An important update</p>
        <h1 id="closure-title">High Tide Studios has closed</h1>

        <p className="closure-intro">
          Thank you to everyone who trusted us with a story, project, podcast or
          film. We have loved being part of your creative journey.
        </p>

        <div className="closure-divider" aria-hidden="true" />

        <p className="closure-continuation">
          Media production continues with <strong>Terry L Media</strong>.
        </p>
        <p className="closure-services">
          Video production, on-location filming, podcasts, editing,
          post-production and related creative services are still available.
        </p>

        <a
          className="closure-logo-link"
          href={TERRY_L_MEDIA_URL}
          aria-label="Visit Terry L Media at terryloughran.com">
          <img
            className="closure-logo"
            src={`${process.env.PUBLIC_URL}/images/TL_logo.png`}
            alt="Terry L Media"
          />
        </a>

        <a className="closure-button" href={TERRY_L_MEDIA_URL}>
          Visit Terry L Media
          <span aria-hidden="true">→</span>
        </a>

        <p className="closure-url">terryloughran.com</p>
        <p className="closure-countdown" aria-live="polite">
          Redirecting in {secondsRemaining} second
          {secondsRemaining === 1 ? '' : 's'}.{' '}
          <a href={TERRY_L_MEDIA_URL}>Continue now</a>
        </p>
      </section>
    </main>
  );
}
