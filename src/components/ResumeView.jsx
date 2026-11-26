import { resumeDetails } from '../data/about.js';
import { contact } from '../data/contact.js';
import { experienceContent, experiences } from '../data/experience.js';
import { skillGroups, skillsContent } from '../data/skills.js';
import useReveal from '../hooks/useReveal.js';
import Icon from './Icons.jsx';
import { Eyebrow, SectionLabel, Tag, tagTones } from './ui.jsx';

function ProofLink({ proof }) {
  if (!proof?.url) {
    return <p className="type-caption mt-4">Proof link will be added to Drive.</p>;
  }

  return (
    <div className="mt-4">
      <a
        href={proof.url}
        target="_blank"
        rel="noopener noreferrer"
        className="pressable arrow-btn inline-flex items-center gap-2 text-[13px] font-semibold text-accent hover:opacity-70"
      >
        {proof.label || 'View proof'}
        <Icon name="link" className="h-4 w-4" />
      </a>
    </div>
  );
}

function DisclosureRow({ children, proof }) {
  return (
    <details className="grouped-row proof-row">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
        <div className="min-w-0 flex-1">{children}</div>
        <Icon name="chevron" className="proof-chevron mt-1 h-4 w-4 shrink-0 text-muted" />
      </summary>
      <ProofLink proof={proof} />
    </details>
  );
}

function DetailBlock({ detail }) {
  return (
    <DisclosureRow proof={detail.proof}>
      <span className="type-caption">{detail.label}</span>
      <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.012em] text-ink">
        {detail.title}
      </h3>
      <p className="type-small mt-1.5">{detail.detail}</p>
    </DisclosureRow>
  );
}

function ExperienceList() {
  return (
    <div>
      {experiences.map((experience) => (
        <DisclosureRow key={experience.id} proof={experience.proof}>
          <div className="flex gap-4">
            <span aria-hidden="true" className="timeline-dot mt-[9px]" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
                <h3 className="text-[17px] font-semibold tracking-[-0.012em] text-ink">
                  {experience.title}
                </h3>
                <span className="type-caption tabular-nums">{experience.year}</span>
              </div>
              <p className="type-small mt-1.5">
                {experience.organization} · {experience.period}
              </p>
              <p className="type-small mt-3">{experience.description}</p>
            </div>
          </div>
        </DisclosureRow>
      ))}
    </div>
  );
}

function SkillGroupCard({ title, items }) {
  return (
    <div className="grouped-row">
      <h3 className="type-label text-muted">{title}</h3>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {items.map((item, index) => (
          <Tag key={item} tone={tagTones[index % tagTones.length]}>
            {item}
          </Tag>
        ))}
      </div>
    </div>
  );
}

function SkillsPanel({ languages }) {
  const languageItems = languages.items.map(
    (language) => `${language.name} · ${language.level}`,
  );

  return (
    <section>
      <SectionLabel icon="spark">Skills</SectionLabel>
      <p className="type-small mt-3">{skillsContent.hint}</p>
      <div className="mt-7">
        {skillGroups.map((group) => (
          <SkillGroupCard key={group.id} title={group.title} items={group.items} />
        ))}
        <SkillGroupCard title={languages.label} items={languageItems} />
      </div>
    </section>
  );
}

function CvAction() {
  if (!contact.cv.url) {
    return (
      <span
        aria-disabled="true"
        className="inline-flex min-h-[48px] cursor-not-allowed items-center justify-center gap-2 rounded-pill bg-[var(--fill)] px-6 text-[15px] font-semibold text-muted"
      >
        CV on Google Drive
        <Icon name="link" className="h-4 w-4" />
      </span>
    );
  }

  return (
    <a
      href={contact.cv.url}
      target="_blank"
      rel="noopener noreferrer"
      className="pressable press-glow arrow-btn inline-flex min-h-[48px] items-center justify-center gap-2 rounded-pill bg-accent px-6 text-[15px] font-semibold text-on-accent hover:brightness-110"
    >
      Download CV
      <Icon name="arrow" className="h-4 w-4" />
    </a>
  );
}

export default function ResumeView() {
  useReveal();
  const { education, course, languages } = resumeDetails;

  return (
    <section className="mx-auto w-[min(1120px,calc(100%-2.5rem))] pb-28 pt-10 md:pb-32 md:pt-16">
      <header className="mb-14 md:mb-20" data-reveal="">
        <Eyebrow>Resume</Eyebrow>
        <h1 className="type-display mt-5">{experienceContent.title}</h1>
        <p className="type-intro measure mt-4">{experienceContent.subtitle}</p>
      </header>

      <div className="grid gap-16 md:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] md:gap-20">
        <div className="space-y-14">
          <section data-reveal="">
            <SectionLabel icon="briefcase">Experience</SectionLabel>
            <div className="mt-6">
              <ExperienceList />
            </div>
          </section>

          <section data-reveal="">
            <SectionLabel icon="book">Education</SectionLabel>
            <div className="mt-6">
              <DetailBlock detail={education} />
            </div>
          </section>

          <section data-reveal="">
            <SectionLabel icon="check">Courses &amp; Certifications</SectionLabel>
            <div className="mt-6">
              <DetailBlock detail={course} />
            </div>
          </section>
        </div>

        <aside data-reveal="">
          <SkillsPanel languages={languages} />
        </aside>
      </div>

      <div
        className="surface-raised mt-16 flex flex-col gap-6 p-6 md:mt-24 md:flex-row md:items-center md:justify-between md:p-8"
        data-reveal=""
      >
        <div>
          <span className="type-caption">Document</span>
          <strong className="mt-2 block text-[19px] font-semibold tracking-[-0.015em] text-ink">
            {contact.cv.title}
          </strong>
        </div>
        <CvAction />
      </div>
    </section>
  );
}
