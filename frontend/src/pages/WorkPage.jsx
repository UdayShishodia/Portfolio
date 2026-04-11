import { useNavigate } from 'react-router-dom';

import DotGrid from '../components/DotGrid';
import ScrollStack, { ScrollStackItem } from '../components/ScrollStack';
import { projects } from '../data/projects';

export default function WorkPage() {
  const navigate = useNavigate();

  return (
    <section id="projects" className="projects section section--no-border">
      <div className="work-dot-grid" aria-hidden="true">
        <DotGrid
          dotSize={5}
          gap={15}
          baseColor="#111827"
          activeColor="#111827"
          proximity={120}
          shockRadius={250}
          shockStrength={5}
          resistance={750}
          returnDuration={1.5}
        />
      </div>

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
