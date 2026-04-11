import { useNavigate } from 'react-router-dom';

import ScrollStack, { ScrollStackItem } from '../components/ScrollStack';
import { projects } from '../data/projects';

export default function WorkPage() {
  const navigate = useNavigate();

  return (
    <section id="projects" className="projects section section--no-border">
      <div className="container work-container">
        <header className="work-header">
          <h1 className="work-header-title">Portfolio</h1>
          <p className="work-header-subtitle">
            A list of my personal projects, some contracted work, and
            fun little experiments.
          </p>
        </header>

        <div className="work-stack-wrapper">
          <ScrollStack>
            {projects.map((project) => (
              <ScrollStackItem
                key={project.slug}
                onClick={() => navigate(`/work/${project.slug}`)}
              >
                <div className="stack-card-eyebrow">{project.eyebrow}</div>
                <h3 className="stack-card-title">{project.title}</h3>
                <p className="stack-card-description">
                  {project.shortDescription}
                </p>
                <div className="stack-card-tech">
                  {project.tech.join(' · ')}
                </div>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>
      </div>
    </section>
  );
}
