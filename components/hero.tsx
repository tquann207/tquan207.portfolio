import { ActionIcon } from "./action-icon";
import { profile } from "@/content/site";
import { withBasePath } from "@/content/site-config";
import { TechnicalLabel } from "./technical-label";

export function Hero() {
  return (
    <section className="hero site-shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <TechnicalLabel>ENGINEERING PORTFOLIO</TechnicalLabel>
        <div className="dark-hero-status"><i aria-hidden="true" /> OPEN TO SUMMER 2027 CO-OP</div>
        <h1 id="hero-title" className="hero-title" aria-label="Quan Tran — Mechanical Engineering">
          <span className="hero-name">Hi, I’m <b>Quan Tran.</b></span>
          <span>Mechanical</span>
          <span className="hero-title__accent">Engineering.</span>
        </h1>
        <p className="hero-focus">Testing &amp; validation · Mechanical design · Product development</p>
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
        <span className="dark-portrait-watermark" aria-hidden="true">ENGINEERING</span>
        <div className="portrait-panel">
          {profile.profileImage ? <img src={profile.profileImage} srcSet={profile.profileImageSrcSet} sizes="(max-width: 760px) 170px, (max-width: 900px) 232px, 320px" alt="Portrait of Quan Tran" width="600" height="800" fetchPriority="high" /> : null}
        </div>
        <figcaption><span>DESIGN / BUILD / TEST</span><span>MECHANICAL<br/>ENGINEERING</span></figcaption>
      </figure>
    </section>
  );
}
