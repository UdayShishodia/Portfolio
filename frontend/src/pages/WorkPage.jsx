import { Link } from 'react-router-dom';

import Bay from '../components/Bay';
import FreeBay from '../components/FreeBay';
import usePageTitle from '../hooks/usePageTitle';
import { projects } from '../data/projects';

export default function WorkPage() {
  usePageTitle('Work');

  return (
    <>
      <div className="full-lot">
        <div className="lane wrap">
          <h1>Work</h1>
          <p>My two main projects, two jobs and this website.</p>
        </div>
        <div className="lot lot--top">
          <div className="lot-row">
            {projects.slice(0, 3).map((project) => (
              <Bay key={project.slug} project={project} />
            ))}
          </div>
        </div>
        <div className="lot lot--bottom lot--flip">
          <div className="lot-row">
            {projects.slice(3).map((project) => (
              <Bay key={project.slug} project={project} />
            ))}
            <FreeBay asLink />
          </div>
        </div>
      </div>

      <section className="index paint-white">
        <div className="wrap">
          <h2 className="visually-hidden">All projects</h2>
          <ul>
            {projects.map((project) => (
              <li key={project.slug}>
                <Link to={`/work/${project.slug}`}>
                  <span className="index-name">{project.name}</span>
                  <span>{project.summary}</span>
                  <span className="index-role">{project.role}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
