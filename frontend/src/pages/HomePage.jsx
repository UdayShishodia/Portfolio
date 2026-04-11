import { Link } from 'react-router-dom';

import TextPressure from '../components/TextPressure';
import TiltedCard from '../components/TiltedCard';

export default function HomePage() {
  return (
    <section id="home" className="hero section">
      <div className="container hero-inner">
        {/* Left: intro */}
        <div>
          <div className="hero-title-block">
            <div className="hero-title-line hero-title-line--primary">
              <TextPressure
                text="Software developer,"
                flex
                alpha={false}
                stroke={false}
                width
                weight
                italic
                textColor="#111827"
                minFontSize={48}
              />
            </div>
            <div className="hero-title-line">
              <TextPressure
                text="building practical, reliable solutions."
                flex
                alpha={false}
                stroke={false}
                width
                weight
                italic
                textColor="#111827"
                minFontSize={36}
              />
            </div>
          </div>

          <p className="hero-subtitle">
            From support tickets to production code, I like fixing real
            problems and shipping work that actually helps people.
          </p>

          <p className="hero-body">
            I&apos;m currently studying Information Technology – Software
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
            <Link to="/contact" className="btn btn-ghost">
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
