export default function ContactPage() {
  return (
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
            <a
              href="https://www.linkedin.com/in/uday-singh-shishodia-614b8332b/"
              className="contact-link"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/UdayShishodia"
              className="contact-link"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
