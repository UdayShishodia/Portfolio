import { Link } from 'react-router-dom';

import Bay from '../components/Bay';
import FreeBay from '../components/FreeBay';
import NeedsList from '../components/NeedsList';
import SpotFinder from '../components/SpotFinder';
import usePageTitle from '../hooks/usePageTitle';
import { getProject } from '../data/projects';
import { EMAIL } from '../data/contact';

const nordlot = getProject('nordlot');
const commonground = getProject('commonground');
const jobs = [getProject('tinytera'), getProject('atlantic-lottery')];
const website = getProject('portfolio-site');

const TOOLS = [
  ['React and Tailwind', 'TinyTera, and React for this website'],
  ['JavaScript, Mapbox and Capacitor', 'NordLot'],
  ['ASP.NET Core and SQL Server', 'TinyTera'],
  ['Node.js, Express and MySQL', 'CommonGround and NordLot'],
  ['Jira, Confluence and ServiceNow', 'Atlantic Lottery'],
];

export default function HomePage() {
  usePageTitle();

  return (
    <>
      <section className="opening">
        <div className="opening-words wrap">
          <h1>I’m Uday, a software developer in Moncton</h1>
          <p>
            I co-founded NordLot and won Hack4Change 2026 with CommonGround.
          </p>
        </div>
        <div className="lot lot--opening">
          <div className="lot-row">
            <Bay project={nordlot} />
            <Bay project={commonground} />
            <FreeBay />
          </div>
        </div>
      </section>

      <section className="feature paint-cobalt">
        <div className="wrap">
          <div className="feature-words">
            <h2>NordLot shows drivers which spots are free</h2>
            <div>
              <p>
                Cameras read the lot every few seconds, so drivers can check
                before they turn in. I’m a co-founder, and I work on the
                front end, the driver app and some of the backend.
              </p>
              <Link className="btn" to={`/work/${nordlot.slug}`}>
                <span>My work on NordLot</span>
              </Link>
            </div>
          </div>
        </div>
        <SpotFinder />
      </section>

      <section className="feature paint-orange">
        <div className="wrap feature-split">
          <div>
            <h2>CommonGround shows donors what shelters need</h2>
            <p>
              It took 1st place at Hack4Change 2026 and is now being built for
              real use in Greater Moncton. I built the API, database and
              sign-in.
            </p>
            <Link className="btn" to={`/work/${commonground.slug}`}>
              <span>My work on CommonGround</span>
            </Link>
          </div>
          <NeedsList />
        </div>
      </section>

      <section className="jobs paint-ink">
        <h2 className="wrap">Where I’ve worked</h2>
        <div className="lot lot--jobs">
          <div className="lot-row">
            {jobs.map((job) => (
              <Bay key={job.slug} project={job} heading="h3" />
            ))}
          </div>
        </div>
      </section>

      <section className="tools paint-white">
        <div className="wrap">
          <h2>What I build with, and where I used it</h2>
          <dl>
            {TOOLS.map(([tool, where]) => (
              <div key={tool}>
                <dt>{tool}</dt>
                <dd>{where}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="lot lot--jobs lot--bottom lot--flip">
        <h2 className="visually-hidden">More work</h2>
        <div className="lot-row">
          <Bay project={website} heading="h3" />
          <Link to="/work" className="bay paint-lilac">
            <span className="bay-inner">
              <span className="bay-label">
                <h3 className="bay-name">All my work</h3>
                <span className="bay-line">Every project in one place</span>
              </span>
            </span>
          </Link>
        </div>
      </section>

      <section className="hello paint-yellow">
        <div className="wrap">
          <img
            src="/profile.jpg"
            alt="Uday Shishodia, smiling, in glasses and a dark suit"
            width="318"
            height="375"
            loading="lazy"
          />
          <div>
            <h2>I like fixing real problems</h2>
            <p>
              I started in tech support and moved into code. Now I’m studying
              software development at NBCC in Moncton.
            </p>
            <Link className="btn" to="/about">
              <span>More about me</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="last-spot paint-green">
        <div className="wrap">
          <h2>Looking for a junior developer?</h2>
          <a className="big-link" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </div>
      </section>
    </>
  );
}
