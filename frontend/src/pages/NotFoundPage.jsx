import { Link } from 'react-router-dom';

import usePageTitle from '../hooks/usePageTitle';

export default function NotFoundPage() {
  usePageTitle('Page not found');

  return (
    <section className="lost wrap">
      <h1>This page doesn’t exist</h1>
      <p>The link may be old, or the address has a typo.</p>
      <Link className="btn" to="/work">
        <span>See my work</span>
      </Link>
    </section>
  );
}
