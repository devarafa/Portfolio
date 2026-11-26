import { aboutIntro } from '../data/about.js';
import { socialLinks } from '../data/contact.js';
import { hero } from '../data/site.js';
import Icon from './Icons.jsx';
import {
  AvatarFrame,
  Eyebrow,
  GhostButton,
  PrimaryButton,
} from './ui.jsx';

function StatusLine({ children, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-[13px] font-semibold text-muted ${className}`}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-pill bg-accent" />
      {children}
    </span>
  );
}

function SocialRow({ caption, className = '' }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {socialLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.name}
          className="pressable grid h-11 w-11 place-items-center rounded-pill bg-[var(--fill)] text-ink hover:bg-[var(--fill-strong)] hover:text-accent"
        >
          <Icon name={link.icon} className="h-[18px] w-[18px]" />
        </a>
      ))}
      <span className="type-caption">{caption}</span>
    </div>
  );
}

function FactsStrip({ className = '' }) {
  return (
    <div className={`grid grid-cols-2 gap-x-8 gap-y-7 md:grid-cols-4 ${className}`}>
      {hero.facts.map((fact) => (
        <div key={fact.label} className="border-t border-line/70 pt-4">
          <strong className="block text-[26px] font-semibold tracking-[-0.03em] tabular-nums text-ink md:text-[32px]">
            {fact.value}
          </strong>
          <span className="type-caption mt-1 block">{fact.label}</span>
        </div>
      ))}
    </div>
  );
}

function AboutPanel({ onNavigate, compact = false }) {
  const { label, heading, intro, cards, cta } = aboutIntro;

  return (
    <section className={compact ? 'mt-16' : 'editorial-section mt-20'}>
      <div className={compact ? '' : 'mx-auto max-w-[900px]'}>
        <Eyebrow>{label}</Eyebrow>
        <h2 className={`mt-5 ${compact ? 'type-headline' : 'type-section'}`}>
          {heading}
        </h2>
        <p className="type-intro measure mt-4">{intro}</p>

        <div className={`mt-9 ${compact ? '' : 'grid grid-cols-3 gap-10'}`}>
          {cards.map((card, index) => (
            <article
              key={card.id}
              className={`border-t border-line/70 pt-5 ${compact ? 'mt-6' : ''}`}
            >
              <span className="type-caption tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 text-[17px] font-semibold tracking-[-0.01em] text-ink">
                {card.title}
              </h3>
              <p className="type-small mt-2">{card.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <GhostButton onClick={() => onNavigate(cta.view)}>
            {cta.label}
            <Icon name="arrow" className="h-4 w-4" />
          </GhostButton>
        </div>
      </div>
    </section>
  );
}

function PortraitBlock({ mobile = false }) {
  return (
    <div>
      <AvatarFrame
        image={hero.profile.image}
        alt={hero.profile.alt}
        chip={hero.profile.chip}
        size={mobile ? 'mobile' : 'desktop'}
      />
      <div
        className={`flex items-baseline justify-between gap-4 border-t border-line/70 pt-4 ${
          mobile ? 'mt-5' : 'mt-6'
        }`}
      >
        <p className="type-small">
          {hero.greeting} <strong className="font-semibold text-ink">{hero.name}</strong>
        </p>
        {mobile ? null : <p className="type-caption">{hero.role}</p>}
      </div>
    </div>
  );
}

export default function HomeView({ onNavigate }) {
  return (
    <>
      {/* Mobile: one continuous editorial column. */}
      <section className="px-5 pb-32 pt-4 md:hidden">
        <StatusLine className="hero-rise rise-1">{hero.availability}</StatusLine>

        <div className="hero-rise rise-2 mt-8">
          <PortraitBlock mobile />
          <p className="type-small mt-3">{hero.role}</p>
        </div>

        <h1 className="type-hero hero-rise rise-3 mt-8">{hero.headline}</h1>
        <p className="type-intro hero-rise rise-4 mt-4">{hero.description}</p>

        <div className="hero-rise rise-5 mt-8 flex flex-col gap-3">
          <PrimaryButton full onClick={() => onNavigate('contact')}>
            Contact Me
            <Icon name="arrow" className="h-4 w-4" />
          </PrimaryButton>
          <GhostButton full onClick={() => onNavigate('projects')}>
            View projects
          </GhostButton>
        </div>

        <div className="hero-rise rise-5 mt-9">
          <SocialRow caption={hero.socialCaption} />
        </div>

        <FactsStrip className="mt-12" />
        <AboutPanel compact onNavigate={onNavigate} />
      </section>

      {/* Desktop: editorial hero with a signature typographic canvas. */}
      <section className="mx-auto hidden w-[min(1120px,calc(100%-4rem))] pb-4 pt-14 md:block">
        <div className="grid grid-cols-[1.05fr_0.95fr] items-center gap-16">
          <div>
            <StatusLine className="hero-rise rise-1">{hero.availability}</StatusLine>
            <h1 className="type-hero hero-rise rise-2 mt-8 max-w-[14ch]">
              {hero.headline}
            </h1>
            <p className="type-intro measure hero-rise rise-3 mt-7">
              {hero.description}
            </p>
            <div className="hero-rise rise-4 mt-10 flex flex-wrap items-center gap-4">
              <PrimaryButton onClick={() => onNavigate('contact')}>
                Contact Me
                <Icon name="arrow" className="h-4 w-4" />
              </PrimaryButton>
              <GhostButton onClick={() => onNavigate('projects')}>
                View projects
              </GhostButton>
            </div>
            <div className="hero-rise rise-5 mt-12">
              <SocialRow caption={hero.socialCaption} />
            </div>
          </div>

          <div className="hero-rise rise-4">
            <PortraitBlock />
          </div>
        </div>

        <FactsStrip className="mt-24" />
        <AboutPanel onNavigate={onNavigate} />
      </section>
    </>
  );
}
