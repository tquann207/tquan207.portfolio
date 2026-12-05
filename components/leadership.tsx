import { Reveal } from "./reveal";
import { TechnicalLabel } from "./technical-label";

const awards = [
  "Dean’s List — University of Cincinnati",
  "UC Global Scholarship / International Outreach Award — 2025",
];

export function Leadership() {
  return (
    <section className="leadership-section" aria-labelledby="leadership-title">
      <div className="site-shell leadership-layout">
        <Reveal className="leadership-story">
          <TechnicalLabel>LEADERSHIP / STEM CLUB</TechnicalLabel>
          <h2 id="leadership-title">Leading teams through the build.</h2>
          <p className="leadership-meta">Head of Technical Division / Nguyen Huu Huan High School / Sep 2023 — May 2025</p>
          <p>
            Led technical projects and mentored STEM Club members in AutoCAD and SolidWorks, supporting concept development, design reviews, prototyping and testing.
          </p>
        </Reveal>
        <Reveal className="awards-list" delay={100}>
          <TechnicalLabel>EDUCATION / SELECTED AWARDS</TechnicalLabel><p>University of Cincinnati · B.S. Mechanical Engineering · GPA 3.8 · Expected May 2030</p>
          <ol>
            {awards.map((award, index) => (
              <li key={award}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {award}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
