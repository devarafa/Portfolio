import { projects, projectsContent } from '../data/projects.js';
import useReveal from '../hooks/useReveal.js';
import ProjectCard from './ProjectCard.jsx';
import { Eyebrow } from './ui.jsx';

export default function ProjectsView() {
  useReveal();

  return (
    <section className="mx-auto w-[min(1200px,calc(100%-2.5rem))] pb-28 pt-10 md:pb-32 md:pt-16">
      <header className="mb-12 md:mb-16" data-reveal="">
        <Eyebrow>Projects</Eyebrow>
        <h1 className="type-display mt-5">{projectsContent.title}</h1>
        <p className="type-intro measure mt-4">{projectsContent.subtitle}</p>
      </header>

      <div className="bento-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
