import { ActionIcon } from "./action-icon";
import { profile } from "@/content/site";
import { withBasePath } from "@/content/site-config";
import { TechnicalLabel } from "./technical-label";

export function Hero() {
  return (
    <section className="hero site-shell hero--portrait-led" aria-labelledby="hero-title">
      <span className="hero-backdrop-word" aria-hidden="true">ENGINEERING</span>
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
        <div className="hero-portrait-halo" aria-hidden="true" />
        <svg className="hero-clip-defs" width="0" height="0" aria-hidden="true" focusable="false">
          <defs><clipPath id="hero-original-portrait-cutout" clipPathUnits="objectBoundingBox"><path d="M0.6141 0.0287 L0.6095 0.0406 L0.5446 0.0389 L0.5214 0.0304 L0.4542 0.0296 L0.4635 0.0330 L0.4623 0.0406 L0.4403 0.0380 L0.4357 0.0313 L0.4114 0.0347 L0.3766 0.0482 L0.3557 0.0761 L0.3198 0.0820 L0.3117 0.0947 L0.2978 0.0938 L0.2677 0.1243 L0.2457 0.1327 L0.2457 0.1513 L0.2086 0.1682 L0.2132 0.1953 L0.2016 0.1970 L0.2074 0.2096 L0.1958 0.2240 L0.1947 0.2722 L0.2086 0.2764 L0.2086 0.2857 L0.2190 0.2866 L0.2294 0.3035 L0.2410 0.3043 L0.2457 0.3195 L0.2688 0.3288 L0.2596 0.3618 L0.2654 0.3922 L0.2816 0.4218 L0.3210 0.4505 L0.3534 0.5224 L0.3441 0.5368 L0.2526 0.6036 L0.0000 0.6822 L0.0000 1.0000 L1.0000 1.0000 L1.0000 0.6974 L0.7312 0.6154 L0.6941 0.5943 L0.6559 0.5444 L0.6605 0.5089 L0.6756 0.4954 L0.6918 0.4463 L0.7219 0.4277 L0.7451 0.3964 L0.7543 0.3719 L0.7451 0.3288 L0.7659 0.3263 L0.7671 0.3077 L0.7845 0.3001 L0.8007 0.2697 L0.8146 0.2637 L0.8065 0.2629 L0.8169 0.2401 L0.8123 0.2223 L0.8204 0.1986 L0.8053 0.1953 L0.7995 0.1724 L0.7845 0.1699 L0.7856 0.1547 L0.7706 0.1589 L0.7625 0.1420 L0.7381 0.1429 L0.7335 0.1268 L0.7404 0.1243 L0.7207 0.1209 L0.7161 0.1040 L0.6941 0.0854 L0.6964 0.0778 L0.6813 0.0676 L0.6512 0.0676 Z"/></clipPath></defs>
        </svg>
        <div className="portrait-panel hero-original-cutout">
          {profile.profileImage ? <img src={profile.profileImage} alt="Portrait of Quan Tran" width="864" height="1184" fetchPriority="high" /> : null}
        </div>
        <figcaption className="hero-design-signature"><span>DESIGN / BUILD / TEST</span><strong><span>MECHANICAL</span><span>DESIGN.</span></strong></figcaption>
      </figure>
      <a className="hero-scroll-cue" href="#experience" aria-label="Scroll to engineering experience"><span className="hero-scroll-mouse" aria-hidden="true"/><span>SCROLL TO EXPLORE</span></a>
    </section>
  );
}
