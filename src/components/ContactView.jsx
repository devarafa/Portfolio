import { useEffect, useRef, useState } from 'react';
import {
  contact,
  contactSocialLinks,
  freelancingLinks,
} from '../data/contact.js';
import useReveal from '../hooks/useReveal.js';
import Icon from './Icons.jsx';
import { Eyebrow, Field, PrimaryButton } from './ui.jsx';

function LinkGroup({ label, links }) {
  return (
    <section className="border-t border-line/70 pt-6" data-reveal="">
      <h2 className="type-label text-muted">{label}</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.name}
            className="pressable inline-flex min-h-10 items-center gap-2 rounded-pill bg-[var(--fill)] px-4 text-[13px] font-semibold text-ink hover:bg-[var(--fill-strong)] hover:text-accent"
          >
            <Icon name={link.icon} className="h-4 w-4" />
            {link.name}
          </a>
        ))}
      </div>
    </section>
  );
}

export default function ContactView() {
  useReveal();
  const [status, setStatus] = useState('');
  const timerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    const subject = encodeURIComponent(`Portfolio inquiry from ${name || 'a visitor'}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);

    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;

    setStatus(contact.form.statusMessage);
    form.reset();
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setStatus(''), 6000);
  };

  return (
    <section className="mx-auto w-[min(1120px,calc(100%-2.5rem))] pb-28 pt-10 md:pb-32 md:pt-16">
      <header className="mb-14 md:mb-20" data-reveal="">
        <Eyebrow>Contact</Eyebrow>
        <h1 className="type-display mt-5 max-w-[16ch]">
          Let&apos;s build something useful.
        </h1>
        <p className="type-intro measure mt-4">{contact.availability}</p>
      </header>

      <div className="grid gap-14 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
        <div className="space-y-9">
          <a
            href={`mailto:${contact.email}`}
            className="pressable group block border-t border-line/70 pt-6"
            data-reveal=""
          >
            <span className="type-caption">Email</span>
            <strong className="mt-3 block break-all text-[clamp(1.25rem,2.2vw,1.75rem)] font-semibold tracking-[-0.025em] text-accent group-hover:underline">
              {contact.email}
            </strong>
            <span className="type-caption mt-2 block">
              Click to send an email
            </span>
          </a>

          <LinkGroup label="Elsewhere" links={contactSocialLinks} />
          <LinkGroup label="Freelancing" links={freelancingLinks} />
        </div>

        <form
          onSubmit={handleSubmit}
          className="surface-raised space-y-6 p-7 md:p-9"
          data-reveal=""
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Name"
              name="name"
              placeholder="Your name"
              required
            />
            <Field
              label="Email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
            />
          </div>
          <Field
            label="Message"
            name="message"
            rows={5}
            placeholder="Tell me about the project..."
            required
          />
          <PrimaryButton type="submit" full>
            Send Message
            <Icon name="arrow" className="h-4 w-4" />
          </PrimaryButton>
          {status ? (
            <p role="status" className="type-small text-accent">
              {status}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
