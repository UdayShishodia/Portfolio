import { Link } from 'react-router-dom';

import { EMAIL } from '../data/contact';

// The green bay. `asLink` sends people to Contact instead of opening email.
export default function FreeBay({ asLink = false }) {
  return (
    <div className="bay bay--free paint-green">
      <div className="bay-inner">
        <h2 className="free-title">This spot is free</h2>
        <p className="free-text">I’m looking for an internship or junior role.</p>
        {asLink ? (
          <Link className="btn" to="/contact">
            <span>Contact me</span>
          </Link>
        ) : (
          <a className="btn" href={`mailto:${EMAIL}`}>
            <span>Email me</span>
          </a>
        )}
      </div>
    </div>
  );
}
