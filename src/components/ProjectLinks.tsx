import { ArrowUpRight } from 'lucide-react';
import type { Project, Translation } from '../content/contracts';
import { getProjectUrl } from '../content/links';

export function ProjectLinks({
  project,
  labels,
}: {
  readonly project: Project;
  readonly labels: Translation['projectLinks'];
}) {
  return (
    <>
      {(
        [
          'repository',
          'backendRepository',
          'frontendRepository',
          'store',
        ] as const
      ).map((kind) => {
        const url = getProjectUrl(project, kind);
        return url ? (
          <a
            key={kind}
            className="project-case-link"
            href={url}
            aria-label={`${labels[kind]} — ${project.title}`}
          >
            {labels[kind]}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ) : null;
      })}
    </>
  );
}
