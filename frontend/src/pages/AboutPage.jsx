import { Link } from 'react-router-dom';

import usePageTitle from '../hooks/usePageTitle';

const STOPS = [
  ['sky', 'Atlantic Lottery', '2024', 'Support analyst co-op', '/work/atlantic-lottery'],
  ['yellow', 'TinyTera', '2025', 'Software developer intern', '/work/tinytera'],
  ['orange', 'CommonGround', '2026', '1st place, Hack4Change', '/work/commonground'],
  ['cobalt', 'NordLot', 'Now', 'Co-founder', '/work/nordlot'],
];

const SKILLS = [
  ['Front end', 'React, Tailwind, HTML, CSS, JavaScript, Mapbox, Capacitor'],
  ['Back end', 'ASP.NET Core, Node.js, Express, REST APIs, SQL Server, MySQL'],
  ['Tools', 'Git, Jira, Confluence, ServiceNow'],
];

export default function AboutPage() {
  usePageTitle('About');

  return (
    <>
      <section className="about-top">
        <div className="wrap">
          <h1>From support tickets to production code</h1>
        </div>
        <div className="about-bay">
          <div className="about-bay-inner">
            <img
              src="/profile.jpg"
              alt="Uday Shishodia, smiling, in glasses and a dark suit"
              width="318"
              height="375"
            />
          </div>
        </div>
      </section>

      <section className="about-story paint-white">
        <div className="wrap">
          <h2>I’m Uday</h2>
          <div>
            <p>
              I’m studying Information Technology, Software Development at New
              Brunswick Community College in Moncton. Before that I went to
              Moncton High School, where I graduated with the Principal’s Award
              for Excellence.
            </p>
            <p>
              I started out at Atlantic Lottery in 2024 as a support analyst
              co-op, helping staff with hardware, software and network problems.
              It taught me to care about what happens after code ships.
            </p>
            <p>
              In March 2026, my team built CommonGround in 72 hours at the
              Hack4Change hackathon and took 1st place. It shows donors what
              local shelters need right now. I built the API, database and
              sign-in, and it is now being built for real use in Greater
              Moncton.
            </p>
            <p>
              I’m also a co-founder of NordLot, which shows drivers which
              parking spots are free. I work on the front end, the driver app
              and some of the backend.
            </p>
          </div>
        </div>
      </section>

      <section className="stops lot">
        <h2 className="visually-hidden">Where I’ve been</h2>
        <ol className="lot-row">
          {STOPS.map(([color, name, year, role, to]) => (
            <li key={name} className={`bay paint-${color}`}>
              <Link to={to} className="bay-inner stop">
                <span className="stop-year">{year}</span>
                <span className="bay-label">
                  <span className="bay-name">{name}</span>
                  <span className="bay-line">{role}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="tools paint-ink">
        <div className="wrap">
          <h2>What I can do</h2>
          <dl>
            {SKILLS.map(([name, list]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{list}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="last-spot paint-green">
        <div className="wrap">
          <h2>Looking for a junior developer?</h2>
          <Link className="btn" to="/contact">
            <span>Contact me</span>
          </Link>
        </div>
      </section>
    </>
  );
}
