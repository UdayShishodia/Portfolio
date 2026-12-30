import { useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';

import TextPressure from '../components/TextPressure';
import TiltedCard from '../components/TiltedCard';

// Each line is scaled to fill its row, so phones get shorter lines to keep
// the headline large.
const HEADLINE_WIDE = [
  'Software developer',
  'building practical reliable solutions'
];
const HEADLINE_NARROW = [
  'Software developer',
  'building practical',
  'reliable solutions'
];

const narrowScreen = window.matchMedia('(max-width: 640px)');
const subscribeNarrow = (onChange) => {
  narrowScreen.addEventListener('change', onChange);
  return () => narrowScreen.removeEventListener('change', onChange);
};

export default function HomePage() {
  const isNarrow = useSyncExternalStore(
    subscribeNarrow,
    () => narrowScreen.matches
  );
  const headline = isNarrow ? HEADLINE_NARROW : HEADLINE_WIDE;

  return (
    <section id="home" className="hero section">
      <div className="container hero-inner">
        {/* Left: intro */}
        <div>
          <h1 className="visually-hidden">
            Software developer building practical reliable solutions
          </h1>
          <div className="hero-title-block">
            {headline.map((line) => (
              <div key={line} className="hero-title-line">
                <TextPressure text={line} textColor="#111827" />
              </div>
            ))}
          </div>

          <p className="hero-subtitle">
            From support tickets to production code, I like fixing real
            problems and shipping work that actually helps people.
          </p>

          <p className="hero-body">
            I&apos;m currently studying Software
            Development at NBCC and have experience as a Support Analyst at
            Atlantic Lottery Corporation and as a Software Developer Intern
            at TinyTera, working with React, Tailwind, ASP.NET Core, and
            SQL Server to build and maintain web applications for real
            users. Most recently, I won 1st place at Hack4Change 2026 with
            CommonGround — a real-time donation coordination platform for
            Moncton&apos;s homeless-serving organizations.
          </p>

          <div className="hero-actions">
            <Link to="/work" className="btn btn-primary">
              View selected work
            </Link>
            <Link to="/contact" className="btn btn-primary">
              Get in touch
            </Link>
          </div>
        </div>

        {/* Right: Profile + "Currently" card */}
        <aside className="hero-aside">
          <TiltedCard
            imageSrc="/profile.jpg"
            altText="Uday Shishodia"
            captionText="Uday Shishodia"
            containerHeight="260px"
            containerWidth="260px"
            imageHeight="260px"
            imageWidth="260px"
            rotateAmplitude={12}
            scaleOnHover={1.08}
            showMobileWarning={false}
            showTooltip={false}
            displayOverlayContent={false}
          />

          <div className="hero-aside-card">
            <div className="hero-aside-title">Currently</div>

            <div className="hero-aside-row">
              <span className="hero-aside-label">Latest win</span>
              <span className="hero-aside-value">
                1st · Hack4Change 2026 · CommonGround
              </span>
            </div>

            <div className="hero-aside-row">
              <span className="hero-aside-label">Program</span>
              <span className="hero-aside-value">
                IT – Software Development, NBCC
              </span>
            </div>

            <div className="hero-aside-row">
              <span className="hero-aside-label">Core stack</span>
              <span className="hero-aside-value">
                React · Node.js · ASP.NET Core
              </span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
