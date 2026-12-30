import { Link, Navigate, useParams, useViewTransitionState } from 'react-router-dom';

import usePageTitle from '../hooks/usePageTitle';
import { getProject, projects } from '../data/projects';

function linkText(url) {
  return url.includes('github.com') ? 'See the code' : `Visit ${new URL(url).host}`;
}

export default function ProjectPage() {
  const { slug } = useParams();
  const project = getProject(slug);
  const opening = useViewTransitionState(`/work/${slug}`);
  usePageTitle(project?.name);

  if (!project) return <Navigate to="/work" replace />;

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const { image } = project;

  return (
    <article>
      <header
        className={`project-top paint-${project.color}${image ? ' has-photo' : ''}`}
        style={{ viewTransitionName: opening ? 'bay' : 'none' }}
      >
        <div className="wrap">
          <h1>{project.name}</h1>
          <p>{project.summary}</p>
        </div>
        <div className="project-bay" aria-hidden={image ? undefined : true}>
          <div className="project-bay-inner">
            {image && (
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
              />
            )}
          </div>
        </div>
      </header>

      <div className="project-body paint-white">
        <div className="wrap">
          <dl className="facts">
            <div>
              <dt>My part</dt>
              <dd>{project.role}</dd>
            </div>
            {project.date && (
              <div>
                <dt>When</dt>
                <dd>{project.date}</dd>
              </div>
            )}
            {project.tech && (
              <div>
                <dt>Tools</dt>
                <dd>{project.tech.join(', ')}</dd>
              </div>
            )}
            {project.url && (
              <a className="btn" href={project.url}>
                <span>{linkText(project.url)}</span>
              </a>
            )}
          </dl>

          <div className="story">
            {project.body.map((text) => (
              <p key={text}>{text}</p>
            ))}

            {project.parts && (
              <>
                <h2>{project.partsTitle}</h2>
                <dl className="parts">
                  {project.parts.map(([name, text]) => (
                    <div key={name}>
                      <dt>{name}</dt>
                      <dd>{text}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}

            {project.photos?.map((photo) => (
              <figure key={photo.src} className="story-photo">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                />
                <figcaption className="note">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      <nav className="project-next" aria-label="More work">
        <Link to={`/work/${next.slug}`} className={`next-bay paint-${next.color}`}>
          <span className="next-name">{next.name}</span>
          <span className="next-label">Next project</span>
        </Link>
        <Link to="/work" className="next-all paint-ink">
          All work
        </Link>
      </nav>
    </article>
  );
}
