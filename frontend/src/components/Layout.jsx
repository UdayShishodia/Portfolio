import { useEffect, useRef } from 'react';
import {
  Link,
  NavLink,
  Outlet,
  ScrollRestoration,
  useLocation,
} from 'react-router-dom';

import { getProject } from '../data/projects';
import { EMAIL, GITHUB, LINKEDIN } from '../data/contact';

const GROUNDS = {
  '/': 'pink',
  '/work': 'ink',
  '/about': 'yellow',
  '/contact': 'green',
};

function groundFor(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const project = getProject(path.replace('/work/', ''));
  return project?.color ?? GROUNDS[path] ?? 'pink';
}

export default function Layout() {
  const { pathname } = useLocation();
  const site = useRef(null);
  const main = useRef(null);
  const lastPath = useRef(pathname);

  // Paint the phone browser bar to match the page.
  useEffect(() => {
    const { backgroundColor } = getComputedStyle(site.current);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', backgroundColor);
  }, [pathname]);

  // Move keyboard and screen reader focus to the new page after a link.
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div ref={site} className={`site paint-${groundFor(pathname)}`}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <Link to="/" className="site-name">
          Uday Shishodia
        </Link>
        <nav aria-label="Main">
          <NavLink to="/" end className="nav-home">
            Home
          </NavLink>
          <NavLink to="/work">Work</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </header>

      <main id="main" ref={main} tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="site-footer paint-ink">
        <p>
          Uday Shishodia, Moncton, New Brunswick
          <br />© {new Date().getFullYear()}
        </p>
        <ul>
          <li>
            <a href={`mailto:${EMAIL}`}>Email</a>
          </li>
          <li>
            <a href={LINKEDIN}>LinkedIn</a>
          </li>
          <li>
            <a href={GITHUB}>GitHub</a>
          </li>
        </ul>
      </footer>

      <ScrollRestoration />
    </div>
  );
}
