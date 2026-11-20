'use client';

import { useRef, useState } from 'react';
import { site } from '../lib/site';

const ENDPOINT = 'https://api.staticforms.dev/submit';
const COOLDOWN_MS = 30000;

// Delivered through Static Forms. Progressive enhancement: with JavaScript
// off the form posts natively to the service, which shows its own
// confirmation page. With it on, the submit happens in place and a status
// line appears beside the button.
export default function ContactForm() {
  const [status, setStatus] = useState(null); // null | sending | sent | hold | error
  const lastSent = useRef(0);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (status === 'sending') return;
    if (Date.now() - lastSent.current < COOLDOWN_MS) {
      setStatus('hold');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(String(res.status));
      lastSent.current = Date.now();
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="form" action={ENDPOINT} method="POST" onSubmit={onSubmit}>
      <input type="hidden" name="apiKey" value={site.staticFormsKey} />
      <input type="hidden" name="subject" value="Alamitos Technology website enquiry" />

      {/* Static Forms drops any submission that fills this field. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-hp">Leave this field empty</label>
        <input id="f-hp" name="honeypot" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="field">
        <label htmlFor="f-name">Name</label>
        <input id="f-name" name="name" type="text" autoComplete="name" required />
      </div>

      <div className="field">
        <label htmlFor="f-email">Email</label>
        <input id="f-email" name="email" type="email" autoComplete="email" required />
      </div>

      <div className="field">
        <label htmlFor="f-phone">
          Phone<span className="opt">Optional</span>
        </label>
        <input id="f-phone" name="phone" type="tel" autoComplete="tel" />
      </div>

      <div className="field">
        <label htmlFor="f-company">
          Business<span className="opt">Optional</span>
        </label>
        <input id="f-company" name="company" type="text" autoComplete="organization" />
      </div>

      <div className="field full">
        <label htmlFor="f-message">What do you need help with?</label>
        <textarea
          id="f-message"
          name="message"
          rows={5}
          required
          placeholder="A new computer at home, or the Wi-Fi at our shop keeps dropping."
        />
      </div>

      <div className="form-send">
        <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending' : 'Send message'}
        </button>
        <p className={'form-status' + (status === 'sent' ? ' ok' : status === 'error' ? ' err' : '')} role="status">
          {status === 'sent' && 'Message sent. You will hear back within one full business day.'}
          {status === 'hold' && 'Your message was just sent. Give it a moment before sending another.'}
          {status === 'error' && (
            <>
              The message did not go through. Please email{' '}
              <a href={site.emailHref}>{site.email}</a> instead.
            </>
          )}
        </p>
      </div>
    </form>
  );
}
