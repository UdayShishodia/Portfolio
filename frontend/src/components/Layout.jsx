import { Outlet, useLocation, useNavigate } from 'react-router-dom';

import Dock from './Dock';
import FadeContent from './FadeContent';

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentYear = new Date().getFullYear();

  const dockItems = [
    { icon: 'Home',    onClick: () => navigate('/') },
    { icon: 'Work',    onClick: () => navigate('/work') },
    { icon: 'About',   onClick: () => navigate('/about') },
    { icon: 'Contact', onClick: () => navigate('/contact') },
  ];

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-inner container">
          <Dock
            items={dockItems}
            panelHeight={64}
            baseItemSize={44}
            magnification={72}
            distance={100}
            dockHeight={84}
          />
        </div>
      </header>

      <main className="app-main">
        <FadeContent
          key={location.pathname}
          blur={true}
          duration={2}
          ease="bounce.out"
          initialOpacity={0}
        >
          <Outlet />
        </FadeContent>
      </main>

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
