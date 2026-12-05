import { HeroPortrait } from "./hero-portrait";
import { ActionIcon } from "./action-icon";
import { profile } from "@/content/site";
import { withBasePath } from "@/content/site-config";
import { TechnicalLabel } from "./technical-label";

export function Hero() {
  return (
    <section className="hero-fullbleed" aria-labelledby="hero-title">
      <input type="checkbox" id="hero-pause-motion" className="hero-motion-toggle sr-only" />
      <label htmlFor="hero-pause-motion" className="hero-motion-control">
        <span className="hero-motion-icon" aria-hidden="true" />
        Pause background motion
      </label>
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-backdrop-light" />
        <div className="hero-backdrop-marquee">
          <div className="hero-backdrop-track">
            <span className="hero-backdrop-word">ENGINEERING</span>
            <span className="hero-backdrop-word">ENGINEERING</span>
          </div>
        </div>
      </div>
      <div className="hero site-shell hero--portrait-led">
      <div className="hero-copy">
        <TechnicalLabel>ENGINEERING PORTFOLIO</TechnicalLabel>
        <div className="dark-hero-status"><i aria-hidden="true" /> OPEN TO SUMMER 2027 CO-OP</div>
        <h1 id="hero-title" className="hero-title" aria-label="Quan Tran — Mechanical Engineering">
          <span className="hero-name">Hello, I’m</span>
          <span className="hero-title__accent">Quan Tran.</span>
        </h1>
        <p className="hero-focus">Mechanical Engineering student at the University of Cincinnati, focused on mechanical design, prototyping, testing, and product development.</p>
        <div className="hero-identity">
          <div className="hero-affiliation">
            <img src={withBasePath("/brands/uc-logo.webp")} width="104" height="48" alt="" />
            <div><strong>{profile.university}</strong><span>B.S. Mechanical Engineering · Expected {profile.graduation} · GPA {profile.gpa}</span></div>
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
          <a className="button button--dark" href="#projects">View selected projects <span aria-hidden="true"><ActionIcon name="projects" /></span></a>
          <a className="button button--line" href={profile.resume} download="Quan Tran Resume.pdf">Download résumé <span aria-hidden="true"><ActionIcon name="document" /></span></a>
        </div>
        <div className="hero-contact">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <span className="sr-only">(opens in a new tab)</span><span aria-hidden="true"><ActionIcon name="link" /></span></a>
          <a href={`mailto:${profile.email}`}>Email Quan <span aria-hidden="true"><ActionIcon name="mail" /></span></a>
          
        </div>
      </div>
      <figure className="hero-visual">
        <div className="portrait-panel hero-original-cutout">
          {profile.profileImage ? <HeroPortrait src={profile.profileImage} /> : null}
        </div>
        <figcaption className="hero-design-signature"><span>DESIGN / BUILD / TEST</span><strong><span>MECHANICAL</span><span>DESIGN.</span></strong></figcaption>
      </figure>
      <a className="hero-scroll-cue" href="#experience" aria-label="Scroll to engineering experience"><span className="hero-scroll-mouse" aria-hidden="true"/><span>SCROLL TO EXPLORE</span></a>
      </div>
    </section>
  );
}
