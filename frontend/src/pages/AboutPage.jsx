export default function AboutPage() {
  return (
    <section id="about" className="about section">
      <div className="container about-inner">
        <div className="about-text">
          <header className="section-header">
            <div className="section-eyebrow">03 · About</div>
            <h2 className="section-title">
              Early-career developer with real-world experience.
            </h2>
          </header>

          <p>
            I&apos;m currently pursuing Information Technology – Software
            Development at New Brunswick Community College in Moncton. My
            high school years at Moncton High School were focused on
            Computer Science, Calculus, and science courses, and I
            graduated with the Principal&apos;s Award for Excellence.
          </p>

          <p>
            Professionally, I&apos;ve worked as a Software Developer Intern
            at TinyTera, where I built and maintained web applications using
            React, Tailwind, ASP.NET Core, SQL Server, and core web
            technologies like HTML, CSS, and JavaScript. I&apos;ve also
            worked as a Support Analyst at Atlantic Lottery Corporation,
            supporting internal users and collaborating with Agile teams
            using tools like Jira, Confluence, and ServiceNow.
          </p>

          <p>
            I care about building interfaces and tools that are functional,
            honest, and easy to maintain — the kind of work that makes life
            a little easier for the people using it and the team maintaining
            it.
          </p>
        </div>

        <aside className="about-aside">
          <div className="about-card">
            <div className="about-card-title">Skills snapshot</div>
            <ul className="about-card-list">
              <li>Front-End: React, Tailwind, HTML, CSS, JavaScript</li>
              <li>Back-End: ASP.NET Core, REST APIs, SQL Server</li>
              <li>Tools: Jira, Confluence, ServiceNow, Git</li>
              <li>Other: Customer support, time management, team work</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
