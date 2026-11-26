import Icon from './Icons.jsx';
import { Tag, tagTones } from './ui.jsx';

export default function ProjectCard({ project, index = 0 }) {
  return (
    <div
      className="h-full"
      data-reveal=""
      style={{ '--reveal-delay': `${Math.min(index, 5) * 45}ms` }}
    >
      <article className="project-card flex h-full flex-col overflow-hidden rounded-lg bg-surface md:rounded-xl">
        <div className="project-media flex items-center justify-center overflow-hidden bg-surface-2 p-4 md:p-6">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              className="h-full w-full object-contain"
            />
          ) : (
            <span className="text-3xl font-semibold tracking-[-0.04em] text-accent">
              {project.monogram}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-6 md:p-7">
          <div className="flex items-center gap-3">
            <span className="type-caption tabular-nums">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-line/70" />
            <span
              className="type-caption"
              style={project.planned ? { color: 'rgb(var(--tone-amber))' } : undefined}
            >
              {project.tag}
            </span>
          </div>

          <h2 className="mt-5 text-[21px] font-semibold leading-tight tracking-[-0.012em] text-ink">
            {project.title}
          </h2>
          <p className="type-small mt-2 max-w-[38em]">{project.note}</p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.technologies.map((technology, techIndex) => (
              <Tag
                key={technology}
                tone={tagTones[techIndex % tagTones.length]}
                compact
              >
                {technology}
              </Tag>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-6 pt-7">
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable arrow-btn inline-flex items-center gap-2 text-[13px] font-semibold text-accent hover:opacity-70"
            >
              Live Demo
              <Icon name="link" className="h-4 w-4" />
            </a>
            <a
              href={project.source}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable arrow-btn inline-flex items-center gap-2 text-[13px] font-semibold text-ink hover:text-accent"
            >
              Source Code
              <Icon name="github" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
