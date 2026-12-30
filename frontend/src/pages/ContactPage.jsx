import { useState } from 'react';

import usePageTitle from '../hooks/usePageTitle';
import { EMAIL, GITHUB, LINKEDIN } from '../data/contact';

export default function ContactPage() {
  const [status, setStatus] = useState('idle');
  usePageTitle('Contact');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <section className="contact">
      <div className="wrap">
        <h1>This spot is free</h1>
        <p className="contact-text">
          I’m looking for an internship or junior role on a team that builds
          real products. I’m in Moncton, New Brunswick.
        </p>

        <a className="big-link" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>

        <div className="contact-actions">
          <button type="button" className="btn" onClick={copy}>
            <span>Copy my email</span>
          </button>
          <a href={LINKEDIN}>LinkedIn</a>
          <a href={GITHUB}>GitHub</a>
        </div>
        <p className="contact-status" role="status">
          {status === 'copied' && 'Email copied.'}
          {status === 'failed' &&
            'Your browser blocked copying. Select the address above instead.'}
        </p>
      </div>

      <div className="contact-bay" aria-hidden="true" />
    </section>
  );
}
