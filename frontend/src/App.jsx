// src/App.jsx
import Orb from '@/components/Orb';   // <-- note capital "O"
import './app.alt.css';

import devImage from '@/assets/dev.png';


// function App() {
//   return (
//     <>
//       {/* Top bar */}
//       <header className="topbar">
//         <div className="logo-box">U</div>

//         <nav className="nav">
//           <a href="#home" className="nav-link nav-link-active">HOME</a>
//           <a href="#skills" className="nav-link">SKILLS</a>
//           <a href="#projects" className="nav-link">PROJECTS</a>
//           <a href="#contact" className="nav-link">CONTACT</a>
//         </nav>
//       </header>

//       {/* Hero */}
//       <main id="home" className="hero-wrapper">
//         {/* Centered orb in the background */}
//         <div className="orb-background">
//           <Orb />
//         </div>

//         <section className="hero">
//           {/* LEFT: text */}
//           <div className="hero-left">
//             <p className="hero-hello">HELLO!</p>

//             <h1 className="hero-heading">
//               I&apos;m <span className="hero-heading-highlight">Uday</span>
//             </h1>

//             <p className="hero-subheading">
//               I&apos;m a <span className="hero-subheading-highlight">full stack</span> developer
//             </p>

//             <p className="hero-description">
//               I specialize in developing and deploying responsive websites and web applications using
//               .NET, React, Node.js, and SQL.
//             </p>

//             {/* Social icons row – keep your own icons here if you already had them */}
//              <div class="hero-social">
//             <a
//               href="https://github.com/your-github"
//               target="_blank"
//               rel="noreferrer"
//             >
//               <i class="fa-brands fa-github"></i>
//             </a>
//             <a
//               href="https://www.linkedin.com/in/your-linkedin"
//               target="_blank"
//               rel="noreferrer"
//             >
//               <i class="fa-brands fa-linkedin"></i>
//             </a>
//             <a
//               href="https://stackoverflow.com/users/your-id"
//               target="_blank"
//               rel="noreferrer"
//             >
//               <i class="fa-brands fa-stack-overflow"></i>
//             </a>
//           </div>


//             <button className="hero-button">Contact Me</button>
//           </div>

//           {/* RIGHT: image card */}
//           <div className="hero-right">
//             <div className="hero-image-card">
//              <img
//   src={devImage}
//   alt="Developer illustration"
// />

//             </div>
//           </div>
//         </section>
//       </main>
//     </>
//   );
// }
function App() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="app">
      {/* HEADER */}
      <header className="app-header">
        <div className="app-header-inner container">
          <div className="brand">
            <span className="brand-name">UDAY SHISHODIA</span>
            <span className="brand-tagline">
              SOFTWARE DEVELOPMENT · MONCTON, NB
            </span>
          </div>

          <nav className="nav">
            <a href="#home" className="nav-link nav-link--active">
              <span className="nav-index">01</span> Home
            </a>
            <a href="#projects" className="nav-link">
              <span className="nav-index">02</span> Work
            </a>
            <a href="#about" className="nav-link">
              <span className="nav-index">03</span> About
            </a>
            <a href="#contact" className="nav-link">
              <span className="nav-index">04</span> Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="app-main">
        {/* HERO */}
        <section id="home" className="hero section">
          <div className="container hero-inner">
            {/* Left: intro */}
            <div>
              <div className="hero-meta-row">
                <span className="hero-meta-label">
                  SOFTWARE DEVELOPMENT · STUDENT
                </span>
                <span className="hero-meta-location">
                  MONCTON · NEW BRUNSWICK
                </span>
              </div>

              <h1 className="hero-title">
                Software developer,
                <br />
                building practical, reliable solutions.
              </h1>

              <p className="hero-subtitle">
                From support tickets to production code, I like fixing real
                problems and shipping work that actually helps people.
              </p>

              <p className="hero-body">
                I&apos;m currently studying Information Technology – Software
                Development at NBCC and have experience as a Support Analyst at
                Atlantic Lottery Corporation and as a Software Developer Intern
                at TinyTera. I&apos;ve worked with React, Tailwind, ASP.NET
                Core, SQL Server, and classic HTML/CSS/JS to build and maintain
                web applications for real users.
              </p>

              <div className="hero-actions">
                <button
                  className="btn btn-primary"
                  onClick={() =>
                    document
                      .getElementById('projects')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  View selected work
                </button>
                <button
                  className="btn btn-ghost"
                  onClick={() =>
                    document
                      .getElementById('contact')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  Get in touch
                </button>
              </div>
            </div>

            {/* Right: "Currently" card */}
            <aside className="hero-aside">
              <div className="hero-aside-card">
                <div className="hero-aside-title">Currently</div>

                <div className="hero-aside-row">
                  <span className="hero-aside-label">Program</span>
                  <span className="hero-aside-value">
                    IT – Software Development, NBCC
                  </span>
                </div>

                <div className="hero-aside-row">
                  <span className="hero-aside-label">Recent roles</span>
                  <span className="hero-aside-value">
                    Support Analyst · Developer Intern
                  </span>
                </div>

                <div className="hero-aside-row">
                  <span className="hero-aside-label">Core stack</span>
                  <span className="hero-aside-value">
                    React · ASP.NET Core · SQL Server
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* PROJECTS / EXPERIENCE HIGHLIGHTS */}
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

        {/* ABOUT */}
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

        {/* CONTACT */}
        <section id="contact" className="contact section section--no-border">
          <div className="container contact-inner">
            <header className="section-header">
              <div className="section-eyebrow">04 · Contact</div>
              <h2 className="contact-title">
                Open to internships, junior roles & collaborations.
              </h2>
            </header>

            <p className="contact-body">
              I&apos;m looking for opportunities where I can grow as a
              developer, contribute to real products, and work with teams that
              care about thoughtful engineering and good user experiences.
            </p>

            <div className="contact-actions">
              <a
                href="mailto:uday.shishodia2005@gmail.com"
                className="btn btn-primary"
              >
                Email me
              </a>

              <div className="contact-links">
                {/* TODO: replace # with your real profile URLs */}
                <a href="#" className="contact-link">
                  LinkedIn
                </a>
                <a href="#" className="contact-link">
                  GitHub
                </a>
                {/* phone link removed on purpose */}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <div>© {currentYear} Uday Shishodia</div>
          <div className="footer-meta">
            <span>Moncton · New Brunswick</span>
            <span className="text-muted">
              IT – Software Development · NBCC
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App; 
