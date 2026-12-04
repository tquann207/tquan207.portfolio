"use client";

import { useState } from "react";
import { bearcatHighlights, boschMetrics, profile } from "@/content/site";
import { withBasePath } from "@/content/site-config";
import { TechnicalLabel } from "./technical-label";
import styles from "./interactive.module.css";

const workflow = [
  ["Prepare", "Set up and verify connector specimens and test-specific fixtures."],
  ["Configure", "Configure measurement equipment, test systems, and environmental chambers for controlled execution."],
  ["Test", "Operate the required test systems and chambers and collect data under controlled conditions."],
  ["Analyze", "Review abnormal measurements and failure behavior across validation tests."],
  ["Report", "Document pass/fail findings for engineering review, troubleshooting, and corrective-action discussions."],
];

function ToggleLabel({ open }: { open: boolean }) {
  return (
    <span className={styles.toggleLabel}>
      {open ? "Hide details" : "View details"}
      <span className={styles.toggleIcon} aria-hidden="true">+</span>
    </span>
  );
}

export function Experience() {
  const [openRole, setOpenRole] = useState<"bosch" | "bearcats" | null>(null);

  const toggle = (role: "bosch" | "bearcats") => {
    setOpenRole((current) => (current === role ? null : role));
  };

  const boschOpen = openRole === "bosch";
  const bearcatsOpen = openRole === "bearcats";

  return (
    <section className="experience-section section-space" id="experience" aria-labelledby="experience-title">
      <div className="site-shell">
        <div className="section-heading">
          <TechnicalLabel>ENGINEERING EXPERIENCE / 02 ROLES</TechnicalLabel>
          <span className="section-note">AUTOMOTIVE / FORMULA SAE</span>
        </div>

        <div className={styles.experienceStack}>
          <article className={`${styles.experienceCard}${boschOpen ? ` ${styles.experienceCardOpen}` : ""}`}>
            <button
              className={styles.experienceSummary}
              type="button"
              aria-expanded={boschOpen}
              onClick={() => toggle("bosch")}
            >
              <span className={`${styles.brandmark} ${styles.brandmarkBosch}`}>
                <img src={withBasePath("/brands/bosch-logo.webp")} alt="Bosch" width="260" height="76" loading="lazy" />
              </span>

              <span className={styles.identity}>
                <span className={styles.index}>01 / ENGINEERING EXPERIENCE</span>
                <strong id="experience-title">Testing &amp; Validation Engineer Intern</strong>
                <span>Bosch Automotive R&amp;D Center Vietnam · Components &amp; Connector Engineering</span>
              </span>

              <span className={styles.meta}>
                <span>{profile.boschTimeline}</span>
                <span>Ho Chi Minh City, Vietnam</span>
                <ToggleLabel open={boschOpen} />
              </span>
            </button>

            <div className={`${styles.teaser}${boschOpen ? ` ${styles.teaserHidden}` : ""}`} aria-hidden={boschOpen}>
              {boschMetrics.map((metric) => (
                <span key={metric.label}>
                  <strong>{metric.value}</strong>
                  <small>{metric.label}</small>
                </span>
              ))}
            </div>

            <div className={`${styles.expand}${boschOpen ? ` ${styles.expandOpen}` : ""}`} aria-hidden={!boschOpen}>
              <div className={styles.expandInner}>
                <div className="experience-body">
                  <figure className="workflow-sheet">
                    <figcaption><span>FIG. 01 / END-TO-END VALIDATION WORKFLOW</span><span>PUBLIC OVERVIEW</span></figcaption>
                    <ol>
                      {workflow.map(([title, detail], index) => (
                        <li key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{detail}</p></div></li>
                      ))}
                    </ol>
                    <p className="figure-note">General methodology. No proprietary fixture geometry, customer details, or internal test data.</p>
                  </figure>

                  <div className="experience-copy">
                    <div><h3>What I tested</h3><p>Automotive connectors across mechanical, electrical, sealing, environmental, and durability testing per USCAR-2, LV214, and JOEM specifications.</p></div>
                    <div><h3>End-to-end laboratory execution</h3><p>Configured laboratory equipment, measurement systems, test fixtures, and environmental chambers according to technical requirements across 6+ customer projects. Supported laboratory organization, 5S practices, and inventory management.</p></div>
                    <div><h3>Failure analysis &amp; reporting</h3><p>Analyzed test data and failure behavior against technical specifications and customer acceptance criteria. Communicated findings to the Test Engineer through 5+ pass/fail reports.</p></div>
                    <div><h3>Kelvin resistance measurement improvement</h3><p>Investigated two 4-wire Kelvin resistance measurement methods across 20 terminal-crimp samples (120 readings) using paired t-tests. Proposed an adjustable fixture concept to control clamping force, probe positioning, and measurement length.</p></div>
                    <div><h3>Aluminum potting fixture design</h3><p>Designed an aluminum potting fixture for a 10 kg target payload based on Test Engineer requirements, addressing specimen positioning and ergonomics. Coordinated fabrication feasibility and quotations with an external supplier.</p></div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <article className={`${styles.experienceCard}${bearcatsOpen ? ` ${styles.experienceCardOpen}` : ""}`}>
            <button
              className={styles.experienceSummary}
              type="button"
              aria-expanded={bearcatsOpen}
              onClick={() => toggle("bearcats")}
            >
              <span className={`${styles.brandmark} ${styles.brandmarkBearcats}`}>
                <img src={withBasePath("/brands/bearcats-racing-logo.png")} alt="Bearcats Racing" width="398" height="140" loading="lazy" />
              </span>

              <span className={styles.identity}>
                <span className={styles.index}>02 / ENGINEERING EXPERIENCE</span>
                <strong>{profile.bearcatRole}</strong>
                <span>Bearcat Electric Racing — University of Cincinnati</span>
              </span>

              <span className={styles.meta}>
                <span>{profile.bearcatTimeline}</span>
                <span>Cincinnati, Ohio</span>
                <ToggleLabel open={bearcatsOpen} />
              </span>
            </button>

            <div className={`${styles.teaser}${bearcatsOpen ? ` ${styles.teaserHidden}` : ""}`} aria-hidden={bearcatsOpen}>
              <span><strong>20,000 rpm</strong><small>Motor test-bench design target</small></span>
              <span><strong>185 kg</strong><small>Target vehicle mass for quick-jack design</small></span>
              <span><strong>2</strong><small>LiDAR sensor models evaluated</small></span>
              <span><strong>1.1 m</strong><small>Modeled LiDAR mounting height</small></span>
            </div>

            <div className={`${styles.expand}${bearcatsOpen ? ` ${styles.expandOpen}` : ""}`} aria-hidden={!bearcatsOpen}>
              <div className={styles.expandInner}>
                <div className="experience-body">
                  <figure className="workflow-sheet">
                    <figcaption><span>FIG. 02 / CURRENT ENGINEERING WORKSTREAMS</span><span>BEARCAT ELECTRIC RACING</span></figcaption>
                    <ol>
                      {bearcatHighlights.map((item, index) => (
                        <li key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{item.title}</h3><p>{item.detail}</p></div></li>
                      ))}
                    </ol>
                    <p className="figure-note">Formula SAE engineering work spanning test-equipment concepts, vehicle service hardware, driverless sensor integration, and subsystem packaging.</p>
                  </figure>

                  <div className="experience-copy">
                    <div><h3>High-speed test concept</h3><p>Developed test-bench design concepts incorporating fixture layout and safety mechanisms for controlled operation at a 20,000 rpm design target.</p></div>
                    <div><h3>Structural service hardware</h3><p>Redesigned chassis quick-jack components with the chassis team for a 185 kg target vehicle mass, evaluating geometry, interfaces, and load paths to improve lifting stability.</p></div>
                    <div><h3>Driverless LiDAR evaluation</h3><p>Compared Ouster OS1 and OS1 Max sensors and modeled geometric FOV coverage at a 1.1 m mounting height to assess cone visibility, sensor placement, and vehicle integration constraints.</p></div>
                    <div><h3>Vehicle integration</h3><p>Brake-line routing is coordinated with drivetrain members to resolve component placement, packaging, and subsystem-integration constraints.</p></div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
