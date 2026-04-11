export default function WorkPage() {
  return (
    <section id="projects" className="projects section">
      <div className="container">
        <header className="section-header">
          <div className="section-eyebrow">02 · Work</div>
          <h2 className="section-title">Selected experience & projects</h2>
        </header>

        <div className="project-list">
          {/* TinyTera – client web apps */}
          <article className="project-card">
            <div>
              <h3 className="project-title">Client Web Apps · TinyTera</h3>
              <p className="project-description">
                Contributed to multiple web applications for clients using
                React and Tailwind. Focused on clean UI, reusable
                components, and working within an existing design system.
              </p>
            </div>
            <div className="project-meta">
              <span>Front-End · React · Tailwind</span>
              <span>Internship</span>
            </div>
            <div className="project-link">Details</div>
          </article>

          {/* Internal CRUD APIs */}
          <article className="project-card">
            <div>
              <h3 className="project-title">
                Internal CRUD APIs · TinyTera
              </h3>
              <p className="project-description">
                Built and maintained internal APIs using ASP.NET Core and
                SQL Server to support internal tools and workflows. Focused
                on clear data models and maintainable, well-structured
                endpoints.
              </p>
            </div>
            <div className="project-meta">
              <span>Back-End · ASP.NET Core · SQL Server</span>
              <span>Internship</span>
            </div>
            <div className="project-link">Details</div>
          </article>

          {/* Atlantic Lottery – support analyst */}
          <article className="project-card">
            <div>
              <h3 className="project-title">
                Support Analyst · Atlantic Lottery Corporation
              </h3>
              <p className="project-description">
                Provided technical support for internal users, working with
                hardware, software, and network issues. Used Jira,
                Confluence, and ServiceNow to manage tickets and
                documentation while collaborating with Agile teams.
              </p>
            </div>
            <div className="project-meta">
              <span>Support · SDLC · Agile</span>
              <span>Co-op</span>
            </div>
            <div className="project-link">Details</div>
          </article>
        </div>
      </div>
    </section>
  );
}
