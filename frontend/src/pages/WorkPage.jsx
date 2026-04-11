import ScrollStack, { ScrollStackItem } from '../components/ScrollStack';

export default function WorkPage() {
  return (
    <section id="projects" className="projects section">
      <div className="container">
        <div className="work-stack-wrapper">
          <ScrollStack>
            <ScrollStackItem>
              <div className="stack-card-eyebrow">Hackathon · 1st Place</div>
              <h3 className="stack-card-title">
                CommonGround — Hack4Change 2026
              </h3>
              <p className="stack-card-description">
                Won 1st place building a real-time donation coordination
                platform for Moncton&apos;s homeless-serving organizations.
                Helps shelters post needs and donors respond in minutes
                instead of days.
              </p>
              <div className="stack-card-tech">
                Node.js · Express · MySQL · JWT
              </div>
            </ScrollStackItem>

            <ScrollStackItem>
              <div className="stack-card-eyebrow">Personal · Full-Stack</div>
              <h3 className="stack-card-title">
                udayshishodia.org — Portfolio Website
              </h3>
              <p className="stack-card-description">
                A multi-page personal portfolio showcasing my experience, projects, and contact info. Built as a React Router app with four dedicated pages (Home, Work, About, Contact), a warm off-white editorial theme, and custom animated UI pieces: a macOS-style Dock nav, a cursor-reactive TextPressure hero headline, a tilt-on-hover profile card.
              </p>
              <div className="stack-card-tech">
                React 18 · TypeScript · ASP.NET Core 8 · EF Core · SQL Server · JWT
              </div>
            </ScrollStackItem>

            <ScrollStackItem>
              <div className="stack-card-eyebrow">Internship</div>
              <h3 className="stack-card-title">
                Software Developer Intern — TinyTera
              </h3>
              <p className="stack-card-description">
                Built client-facing web apps and internal CRUD APIs within
                an existing design system. Focused on reusable components,
                clear data models, and maintainable endpoints.
              </p>
              <div className="stack-card-tech">
                React · Tailwind · ASP.NET Core · SQL Server · Git
              </div>
            </ScrollStackItem>

            <ScrollStackItem>
              <div className="stack-card-eyebrow">Co-op</div>
              <h3 className="stack-card-title">
                Support Analyst — Atlantic Lottery Corporation
              </h3>
              <p className="stack-card-description">
                Provided technical support for internal users across
                hardware, software, and network issues. Triaged tickets,
                documented fixes, and collaborated with Agile teams.
              </p>
              <div className="stack-card-tech">
                Jira · Confluence · ServiceNow · Agile
              </div>
            </ScrollStackItem>

            <ScrollStackItem>
              <div className="stack-card-eyebrow">Course Project</div>
              <h3 className="stack-card-title">
                Routing Blog Web Application
              </h3>
              <p className="stack-card-description">
                Built a routed blog app with server-side rendering,
                database-backed posts, and a small admin flow as part of
                coursework at NBCC.
              </p>
              <div className="stack-card-tech">
                ASP.NET Core MVC · EF Core · SQL Server · Razor · Bootstrap
              </div>
            </ScrollStackItem>

            <ScrollStackItem>
              <div className="stack-card-eyebrow">Term Project</div>
              <h3 className="stack-card-title">
                Recipe Management Web App
              </h3>
              <p className="stack-card-description">
                End-of-term project: CRUD for recipes, categories, and
                users, with form validation, search, and a responsive
                Razor/Bootstrap UI.
              </p>
              <div className="stack-card-tech">
                ASP.NET Core MVC · EF Core · SQL Server · Razor · Bootstrap
              </div>
            </ScrollStackItem>
          </ScrollStack>
        </div>
      </div>
    </section>
  );
}
