import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';

import Dock from './Dock';
import FadeContent from './FadeContent';
import Particles from './Particles';

// Warm greys, close to the page background, so text always stays in front.
const PARTICLE_COLORS = ['#b9b3a4', '#c9c3b5'];

export default function Layout() {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();
  const [fadeKey, setFadeKey] = useState(0);

  const go = (path) => {
    setFadeKey((k) => k + 1);
    navigate(path);
  };

  const dockItems = [
    { icon: 'Home',    onClick: () => go('/') },
    { icon: 'Work',    onClick: () => go('/work') },
    { icon: 'About',   onClick: () => go('/about') },
    { icon: 'Contact', onClick: () => go('/contact') },
  ];

  return (
    <div className="app">
      <div className="app-particles" aria-hidden="true">
        <Particles
          particleCount={140}
          particleSpread={7}
          speed={0.05}
          particleColors={PARTICLE_COLORS}
          moveParticlesOnHover={false}
          alphaParticles
          particleBaseSize={100}
          sizeRandomness={1}
          cameraDistance={30}
          disableRotation={false}
        />
      </div>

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
        {fadeKey === 0 ? (
          <Outlet />
        ) : (
          <FadeContent
            key={fadeKey}
            blur={true}
            duration={2}
            ease="bounce.out"
            initialOpacity={0}
          >
            <Outlet />
          </FadeContent>
        )}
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
