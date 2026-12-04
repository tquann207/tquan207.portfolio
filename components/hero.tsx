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
          <defs><clipPath id="hero-original-portrait-cutout" clipPathUnits="objectBoundingBox"><path transform="scale(.0025 .00186567164)" d="M0 378 C26 365 58 348 88 329 L132 291 Q137 287 140 280 C126 263 117 246 113 230 C103 222 105 203 107 194 L106 184 Q97 179 93 171 L95 165 Q86 157 88 149 L83 139 Q82 128 87 118 L85 111 Q91 103 90 95 L99 86 Q101 75 112 69 L112 62 Q124 55 133 47 L142 45 Q150 36 155 32 L166 29 Q174 22 183 26 L194 30 Q203 26 213 31 L226 29 Q237 33 241 38 L254 38 Q265 45 268 50 L279 54 Q285 61 285 68 L297 76 Q301 86 307 92 L307 104 Q316 110 316 121 L319 130 L315 139 Q319 148 312 157 L307 170 L296 179 Q300 191 296 208 Q293 226 283 233 C278 252 270 269 260 281 L263 301 L272 313 C307 332 352 352 388 366 L400 379 L400 536 L0 536 Z"/></clipPath></defs>
        </svg>
        <div className="portrait-panel hero-original-cutout">
          {profile.profileImage ? <img src={profile.profileImage} srcSet={profile.profileImageSrcSet} sizes="(max-width: 760px) 320px, (max-width: 1000px) 400px, 540px" alt="Portrait of Quan Tran" width="600" height="800" fetchPriority="high" /> : null}
        </div>
        <figcaption className="hero-design-signature"><span>DESIGN / BUILD / TEST</span><strong><span>MECHANICAL</span><span>DESIGN.</span></strong></figcaption>
      </figure>
      <a className="hero-scroll-cue" href="#experience" aria-label="Scroll to engineering experience"><span className="hero-scroll-mouse" aria-hidden="true"/><span>SCROLL TO EXPLORE</span></a>
    </section>
  );
}
