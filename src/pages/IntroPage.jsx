import { contactEmail, contactPhone, emailContactHref, textContactHref } from "../data/contact.js";

const stack = ["Python", "SQL", "JavaScript", "R", "React", "Excel"];

export default function IntroPage({ onOpen, onNavigate, theme, onThemeChange }) {
  return (
    <main className="intro" id="home">
      <header className="intro-top">
        <a className="wordmark" href="#intro" aria-label="Austine Agunda intro" onClick={(event) => { event.preventDefault(); onNavigate("intro"); }}>AA<span>.</span></a>
        <nav className="intro-nav" aria-label="Main navigation">
          <a href="#intro" aria-current="page" onClick={(event) => { event.preventDefault(); onNavigate("intro"); }}>Intro</a>
          <a href="#projects" onClick={(event) => { event.preventDefault(); onNavigate("projects"); }}>Projects</a>
          <a href="#contact" onClick={(event) => { event.preventDefault(); onNavigate("contact"); }}>Contact</a>
        </nav>
        <span className="intro-location">NAIROBI, KENYA</span>
        <button className="theme-toggle" type="button" onClick={onThemeChange} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
          {theme === "dark" ? "☼" : "☾"}
        </button>
      </header>

      <section className="intro-card" aria-labelledby="intro-title">
        <div className="intro-copy">
          <p className="eyebrow"><span className="status-dot" /> A SHORT INTRODUCTION</p>
          <h1 id="intro-title">Austine<br />Agunda<span className="heading-period">.</span></h1>
          <p className="intro-role">Data Analyst <span>·</span> Developer <span>·</span> Brand Strategist</p>
          <p className="intro-summary">I connect statistics and customer insight to help people make clearer decisions through thoughtful digital experiences.</p>
          <div className="intro-actions">
            <button className="button button-dark" type="button" onClick={onOpen}>My Story <span aria-hidden="true">↗</span></button>
            <a className="button button-light" href="/cv/Austine_Agunda_CV_Data_Analyst.pdf" download>
              Download CV <span className="download-cv-icon" aria-hidden="true">↓</span>
            </a>
          </div>
          <section className="intro-stack" aria-label="Languages and tools">
            <p>LANGUAGES &amp; TOOLS</p>
            <ul>
              {stack.map((item, index) => <li key={item} style={{ "--stack-index": index }}>{item}</li>)}
            </ul>
          </section>
          <div className="intro-contact">
            <a href={emailContactHref}>
              <svg className="intro-contact-icon" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
                <rect x="2.25" y="3.5" width="13.5" height="11" rx="1.5" />
                <path d="m3 4.5 6 4.75 6-4.75" />
              </svg>
              {contactEmail}
            </a>
            <a href={`tel:${contactPhone}`}>
              <svg className="intro-contact-icon intro-contact-icon--phone" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
                <path d="m5.1 2.3 2.3 3.1-1.6 1.7c.8 1.9 2.3 3.4 4.2 4.2l1.7-1.6 3.1 2.3-.9 3c-.2.5-.7.8-1.2.7C6.9 14.8 3.2 11.1 2.3 5.3c-.1-.5.2-1 .7-1.2l2.1-1.8Z" />
              </svg>
              +254 707 835 758
            </a>
            <a href={textContactHref}>
              <svg className="intro-contact-icon" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
                <path d="M3 3.25h12v8.5H8l-3.5 3v-3H3z" />
                <path d="M5.5 6.25h7M5.5 8.75h4.5" />
              </svg>
              Text me
            </a>
          </div>
        </div>
        <aside className="intro-art" aria-label="Data, growth, and people">
          <div className="art-orbit art-orbit-one" />
          <div className="art-orbit art-orbit-two" />
          <div className="art-star" aria-hidden="true">✳</div>
          <div className="art-monogram" aria-hidden="true">A<span>.</span></div>
          <div className="art-caption"><span>CURIOUS BY NATURE.</span><span>PRACTICAL BY DESIGN.</span></div>
          <span className="art-coordinate">DATA · GROWTH · PEOPLE</span>
        </aside>
      </section>

      <footer className="intro-footer">
        <span>STATISTICS · ANALYSIS · DIGITAL EXPERIENCES</span>
        <div className="social-links">
          <a href="https://github.com/agunda99" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/agunda-austine" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      </footer>
    </main>
  );
}
