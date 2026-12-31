import { useId, useState } from 'react';
import type { Project, SectionProps } from '../content/contracts';
import { ArrowUpRight, Images } from 'lucide-react';
import {
  featuredProjects,
  secondaryProjects,
  reportsRegistryCase,
  projects,
} from '../content/projects';
import { ProjectLinks } from '../components/ProjectLinks';
import { SectionHeading } from '../components/SectionHeading';
import { ContentImage, MediaFigure } from '../components/ContentImage';
import { GalleryViewer } from '../components/GalleryViewer';
import { projectGalleries } from '../content/galleries';

interface ProjectCardProps extends SectionProps {
  readonly project: Project;
  readonly onExplore: () => void;
}

function ProjectCard({ project, language, text, onExplore }: ProjectCardProps) {
  const technologies = [...(project.stack ?? []), ...(project.platforms ?? [])];
  const countId = useId();
  const count = projectGalleries[project.slug].items.length;
  const action = `${text.gallery.explore} — ${project.title}`;
  return (
    <article
      className="project-card"
      aria-labelledby={`${project.slug}-title`}
      data-reveal="card"
    >
      {project.image && (
        <button
          type="button"
          className="project-cover"
          aria-label={`${text.gallery.openCover} — ${project.title}`}
          aria-describedby={countId}
          onClick={onExplore}
        >
          <ContentImage image={project.image} language={language} />
          <span className="project-cover-icon" aria-hidden="true">
            <Images size={18} />
          </span>
        </button>
      )}
      <span className="project-kind">{project.category[language]}</span>
      <h3 id={`${project.slug}-title`}>{project.title}</h3>
      <p>{project.description[language]}</p>
      {technologies.length > 0 && (
        <div className="tags">
          {technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      )}
      <div className="project-links">
        <button
          type="button"
          className="gallery-trigger"
          aria-label={action}
          aria-describedby={countId}
          onClick={onExplore}
        >
          <Images size={17} aria-hidden="true" />
          {text.gallery.explore}
          <span id={countId}>
            {text.gallery.mediaCount.replace('{count}', String(count))}
          </span>
        </button>
        <ProjectLinks project={project} labels={text.projectLinks} />
      </div>
      {project.slug === 'reports-registry' && (
        <a className="project-case-link" href={`#${reportsRegistryCase.id}`}>
          {text.private}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
    </article>
  );
}

export function ProjectsSection({ language, text }: SectionProps) {
  const [viewer, setViewer] = useState<{ slug: string; index: number } | null>(
    null,
  );
  return (
    <section id="projects" tabIndex={-1} className="section projects-section">
      <div className="container">
        <SectionHeading
          kicker={text.kickers.projects}
          title={text.selected}
          lead={text.selectedLead}
        />
        <div className="project-grid">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              language={language}
              text={text}
              onExplore={() => setViewer({ slug: project.slug, index: 0 })}
            />
          ))}
        </div>
        <article
          id={reportsRegistryCase.id}
          tabIndex={-1}
          className="project-case"
          aria-labelledby="reports-registry-case-title"
        >
          <span className="project-kind">
            {reportsRegistryCase.category[language]}
          </span>
          <h3 id="reports-registry-case-title">Reports Registry</h3>
          <ol className="case-steps" role="list">
            {reportsRegistryCase.steps.map(({ title, body }, index) => (
              <li key={title.en}>
                <h4>
                  <span aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {title[language]}
                </h4>
                <p>{body[language]}</p>
              </li>
            ))}
          </ol>
          <p className="case-disclosure">
            {reportsRegistryCase.disclosure[language]}
          </p>
          <MediaFigure
            image={reportsRegistryCase.image}
            language={language}
            actionLabel={text.gallery.explore}
            onOpen={() =>
              setViewer({
                slug: 'reports-registry',
                index: projectGalleries['reports-registry'].items.findIndex(
                  (item) => item.id === 'rr-import',
                ),
              })
            }
          />
        </article>
        <div className="projects-secondary">
          {secondaryProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              language={language}
              text={text}
              onExplore={() => setViewer({ slug: project.slug, index: 0 })}
            />
          ))}
        </div>
      </div>
      {viewer && (
        <GalleryViewer
          collection={projectGalleries[viewer.slug]}
          initialIndex={viewer.index}
          language={language}
          text={text.gallery}
          project={projects.find((project) => project.slug === viewer.slug)}
          projectLinkLabels={text.projectLinks}
          onClose={() => setViewer(null)}
        />
      )}
    </section>
  );
}
