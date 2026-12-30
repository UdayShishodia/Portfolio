import { Link, useViewTransitionState } from 'react-router-dom';

export default function Bay({ project, heading = 'h2' }) {
  const Heading = heading;
  const to = `/work/${project.slug}`;
  const opening = useViewTransitionState(to);

  return (
    <Link
      to={to}
      viewTransition
      className={`bay paint-${project.color}`}
      style={{ viewTransitionName: opening ? 'bay' : 'none' }}
    >
      <span className="bay-inner">
        {project.image && (
          <img className="bay-photo" src={project.image.src} alt="" />
        )}
        <span className="bay-label">
          <Heading className="bay-name">{project.name}</Heading>
          <span className="bay-line">{project.line}</span>
        </span>
      </span>
    </Link>
  );
}
