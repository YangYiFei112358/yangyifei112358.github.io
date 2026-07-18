import { siteContent } from "./content";

function SectionTitle({
  number,
  id,
  children,
}: {
  number: string;
  id: string;
  children: string;
}) {
  return (
    <div className="section-title">
      <span>{number}</span>
      <h2 id={id}>{children}</h2>
    </div>
  );
}

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <a className="skip-link" href="#main-content">
        跳至主要内容
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="返回首页顶部">
            <span>{siteContent.shortName}</span>
            <span className="brand-suffix">/ PORTFOLIO</span>
          </a>

          <nav aria-label="主导航">
            <a href="#about">关于</a>
            <a href="#work">作品</a>
            <a href="#experience">经历</a>
            <a href="#contact">联系</a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow">
                <span className="status-dot" aria-hidden="true" />
                {siteContent.availability} · {siteContent.location}
              </p>

              <h1 id="hero-title">
                {siteContent.hero.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h1>

              <p className="hero-intro">{siteContent.hero.intro}</p>

              <div className="hero-actions" aria-label="快速链接">
                <a className="button button-primary" href="#work">
                  查看可填写项 <span aria-hidden="true">↓</span>
                </a>
                <a className="button button-secondary" href="#contact">
                  联系我 <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <aside className="status-panel" aria-label="当前状态">
              <div className="status-panel-head">
                <span>STATUS / DRAFT</span>
                <span className="status-pulse" aria-hidden="true" />
              </div>
              <dl>
                <div>
                  <dt>Currently</dt>
                  <dd>{siteContent.status.currently}</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>{siteContent.status.focus}</dd>
                </div>
                <div>
                  <dt>Response</dt>
                  <dd>{siteContent.status.response}</dd>
                </div>
              </dl>
            </aside>
          </div>

          <div className="hero-index" aria-hidden="true">
            <span>SCROLL TO EXPLORE</span>
            <span>01 — 05</span>
          </div>
        </section>

        <section className="section" id="about" aria-labelledby="about-title">
          <SectionTitle number="01 /" id="about-title">ABOUT</SectionTitle>
          <div className="about-grid">
            <p className="about-lead">{siteContent.about.lead}</p>
            <div className="about-copy">
              {siteContent.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="work" aria-labelledby="work-title">
          <SectionTitle number="02 /" id="work-title">SELECTED WORK</SectionTitle>
          <p className="section-intro">{siteContent.guidance.work}</p>

          <div className="project-list">
            {siteContent.projects.map((project) => (
              <article className="project-row" key={project.number}>
                <span className="project-number">{project.number}</span>
                <div className="project-main">
                  <p className="project-disciplines">{project.disciplines}</p>
                  <h3>{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>
                </div>
                <p className="project-note">{project.note}</p>
                <time>{project.year}</time>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="capabilities" aria-labelledby="capabilities-title">
          <SectionTitle number="03 /" id="capabilities-title">WHAT I DO</SectionTitle>
          <p className="section-intro">{siteContent.guidance.capabilities}</p>

          <div className="capability-grid">
            {siteContent.capabilities.map((capability) => (
              <article className="capability" key={capability.number}>
                <span>{capability.number}</span>
                <h3>{capability.title}</h3>
                <p>{capability.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="experience" aria-labelledby="experience-title">
          <SectionTitle number="04 /" id="experience-title">EXPERIENCE &amp; NOW</SectionTitle>
          <div className="experience-grid">
            <div className="timeline">
              {siteContent.experience.map((item) => (
                <div className="timeline-row" key={item.period}>
                  <time>{item.period}</time>
                  <strong>{item.organization}</strong>
                  <span>{item.position}</span>
                </div>
              ))}
            </div>

            <aside className="now-card">
              <p className="eyebrow">NOW / NOTES</p>
              <p>{siteContent.now}</p>
            </aside>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <p className="eyebrow">05 / CONTACT</p>
          <h2 id="contact-title">{siteContent.contact.headline}</h2>
          <p className="contact-copy">{siteContent.contact.copy}</p>

          {siteContent.contact.email ? (
            <a className="email-link" href={`mailto:${siteContent.contact.email}`}>
              {siteContent.contact.email}
              <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <div className="email-link email-placeholder">
              {siteContent.contact.emailPlaceholder}
              <span aria-hidden="true">＋</span>
            </div>
          )}

          <div className="social-links" aria-label="社交链接">
            {siteContent.contact.socials.map((social) =>
              social.href ? (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                  {social.label} <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <span className="social-placeholder" key={social.label}>
                  <strong>{social.label}</strong>
                  <small>{social.hint}</small>
                </span>
              ),
            )}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>© {year} {siteContent.name}</p>
        <p>Built with code, care &amp; curiosity.</p>
        <a href="#top">回到顶部 ↑</a>
      </footer>
    </>
  );
}
