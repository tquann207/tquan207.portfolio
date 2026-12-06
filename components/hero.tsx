import { HeroPortrait } from "./hero-portrait";
import { ActionIcon } from "./action-icon";
import { profile } from "@/content/site";
import { withBasePath } from "@/content/site-config";

export function Hero() {
  return (
    <section className="hero-fullbleed" aria-labelledby="hero-title">
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-backdrop-light" />
        <div className="hero-backdrop-marquee">
          <div className="hero-backdrop-track">
            <span className="hero-backdrop-word">MECHANICAL ENGINEERING</span>
            <span className="hero-backdrop-word">MECHANICAL ENGINEERING</span>
          </div>
        </div>
      </div>
      <div className="hero site-shell hero--portrait-led">
      <div className="hero-copy">
        <div className="hero-intro-meta">
          <span className="hero-portfolio-label">ENGINEERING PORTFOLIO</span>
          <span className="hero-availability"><i aria-hidden="true" /><span>Available for Summer 2027 co-op</span></span>
        </div>
        <h1 id="hero-title" className="hero-title" aria-label="Quan Tran — Mechanical Engineering">
          <span className="hero-name">Hello, I’m</span>
          <span className="hero-title__accent">Quan Tran.</span>
        </h1>
        <p className="hero-focus">Mechanical Engineering student at the University of Cincinnati with hands-on experience in mechanical design, testing and validation. Certified SOLIDWORKS Professional (CSWP) with interests in product development, manufacturing and R&amp;D.</p>
        <div className="hero-identity">
          <div className="hero-affiliation">
            <img src={withBasePath("/brands/uc-logo.webp")} width="104" height="48" alt="" />
            <div><strong>{profile.university}</strong><span>B.S. Mechanical Engineering · Graduation: {profile.graduation} · GPA {profile.gpa}</span></div>
          </div>
          <div className="hero-affiliation">
            <img src={withBasePath("/brands/bosch-logo.webp")} width="104" height="32" alt="" />
            <div><strong>Testing &amp; Validation Engineer Intern</strong><span>Bosch Automotive R&amp;D Center Vietnam · {profile.boschTimeline}</span></div>
          </div>
          <div className="hero-affiliation">
            <img src={withBasePath("/brands/bearcats-racing-logo.png")} width="104" height="40" alt="" style={{backgroundColor:"#101418"}} />
            <div><strong>{profile.bearcatRole}</strong><span>Bearcat Electric Racing · {profile.bearcatTimeline}</span></div>
          </div>
        </div>
        <div className="hero-actions">
          <a className="button button--dark" href="#projects">Explore engineering projects <span aria-hidden="true"><ActionIcon name="projects" /></span></a>
          <a className="button button--line" href={profile.resume} download={profile.resumeDownload ? "Quan Tran Resume.pdf" : undefined}>{profile.resumeDownload ? "Download résumé" : "View résumé"} <span aria-hidden="true"><ActionIcon name="document" /></span></a>
        </div>
        <div className="hero-contact">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <span className="sr-only">(opens in a new tab)</span><span aria-hidden="true"><ActionIcon name="link" /></span></a>
          <a href={`mailto:${profile.email}`}>Email me <span aria-hidden="true"><ActionIcon name="mail" /></span></a>
          
        </div>
      </div>
      <figure className="hero-visual">
        <div className="portrait-panel hero-original-cutout">
          {profile.profileImage ? <HeroPortrait src={profile.profileImage} /> : null}
        </div>
        <figcaption className="hero-design-signature"><span>DESIGN / BUILD / TEST</span><strong><span>DESIGN &amp;</span><span>INNOVATION.</span></strong></figcaption>
      </figure>
      <a className="hero-scroll-cue" href="#experience" aria-label="Explore engineering experience">
        <span className="hero-scroll-label">Scroll to explore</span>
        <span className="hero-scroll-arrow" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v15m-6-6 6 6 6-6"/></svg>
        </span>
      </a>
      </div>
    </section>
  );
}
