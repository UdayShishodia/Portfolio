import { Link, Navigate, useParams } from 'react-router-dom';

import { projects, getProjectIndexBySlug } from '../data/projects';

export default function ProjectPage() {
  const { slug } = useParams();
  const index = getProjectIndexBySlug(slug);

  if (index === -1) {
    return <Navigate to="/work" replace />;
  }

  const project = projects[index];
  const prev = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;

  return (
    <section className="project-detail section section--no-border">
      <div className="container">
        <div className="project-detail-header">
          {project.date && (
            <div className="project-detail-date">{project.date}</div>
          )}
          <h1 className="project-detail-title">{project.title}</h1>
        </div>

        <hr className="project-detail-rule" />

        <div className="project-detail-grid">
          <aside className="project-detail-sidebar">
            <div className="project-detail-author">
              <img
                src="/profile.jpg"
                alt="Uday Shishodia"
                className="project-detail-author-img"
              />
              <span className="project-detail-author-name">
                Uday Shishodia
              </span>
            </div>

            <hr className="project-detail-sidebar-rule" />

            <div className="project-detail-meta">
              <div className="project-detail-meta-label">Tags</div>
              <div className="project-detail-meta-value">
                {project.tags.join(' · ')}
              </div>
            </div>

            <hr className="project-detail-sidebar-rule" />

            {prev && (
              <div className="project-detail-meta">
                <div className="project-detail-meta-label">
                  Previous project
                </div>
                <Link
                  to={`/work/${prev.slug}`}
                  className="project-detail-nav-link"
                >
                  {prev.title}
                </Link>
              </div>
            )}

            {next && (
              <div className="project-detail-meta">
                <div className="project-detail-meta-label">Next project</div>
                <Link
                  to={`/work/${next.slug}`}
                  className="project-detail-nav-link"
                >
                  {next.title}
                </Link>
              </div>
            )}

            <hr className="project-detail-sidebar-rule" />

            <Link to="/work" className="project-detail-back">
              ← Back to work
            </Link>
          </aside>

          <div className="project-detail-main">
            <div className="project-detail-eyebrow">{project.eyebrow}</div>

            {project.longDescription.map((para, i) => (
              <p key={`${project.slug}-${i}`} className="project-detail-body">
                {para}
              </p>
            ))}

            <div className="project-detail-tech-block">
              <div className="project-detail-meta-label">Tech</div>
              <div className="project-detail-tech-value">
                {project.tech.join(' · ')}
              </div>
            </div>

            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer noopener"
                className="project-detail-url"
              >
                {project.url}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
