"use client";

import { useRef, useState } from "react";
import { withBasePath } from "@/content/site-config";
import { TechnicalLabel } from "./technical-label";
import styles from "./engineering-process.module.css";

type EvidenceLink = {
  label: string;
  href: string;
};

type Stage = {
  name: string;
  detail: string;
  summary: string;
  evidence: EvidenceLink[];
};

const stages: Stage[] = [
  {
    name: "Define",
    detail: "Requirements and constraints",
    summary: "Turn the problem into measurable requirements, constraints, and acceptance criteria before committing to hardware.",
    evidence: [
      { label: "Hybrid Health Supply Network", href: "/projects/hybrid-health-supply-network/" },
      { label: "Smart Delivery Box", href: "/projects/smart-delivery-box/" },
    ],
  },
  {
    name: "Design",
    detail: "CAD, concept selection, analysis",
    summary: "Compare concepts, resolve geometry, and use CAD or analysis to make the next design decision defensible.",
    evidence: [
      { label: "F-Race STEM Competition", href: "/projects/f-race/" },
      { label: "Bridge Building Competition", href: "/projects/bridge-building-competition/" },
    ],
  },
  {
    name: "Build",
    detail: "Prototype, fabrication, integration",
    summary: "Convert the selected concept into a physical prototype, fixture, or integrated system that can actually be evaluated.",
    evidence: [
      { label: "Smart Delivery Box", href: "/projects/smart-delivery-box/" },
      { label: "NVH Test Rig", href: "/projects/nvh-test-rig/" },
    ],
  },
  {
    name: "Test",
    detail: "Instrumentation and validation",
    summary: "Use controlled setups, instrumentation, and defined procedures to collect repeatable evidence from the physical system.",
    evidence: [
      { label: "Bosch validation", href: "/#experience" },
      { label: "NVH Test Rig", href: "/projects/nvh-test-rig/" },
    ],
  },
  {
    name: "Analyze",
    detail: "Data, failure modes, interpretation",
    summary: "Interpret measurements and failure behavior instead of stopping at a pass/fail result, then identify what the data is saying.",
    evidence: [
      { label: "Bosch validation", href: "/#experience" },
      { label: "Smart Delivery Box", href: "/projects/smart-delivery-box/" },
    ],
  },
  {
    name: "Improve",
    detail: "Iteration and corrective action",
    summary: "Feed what was learned back into geometry, setup, or process changes and verify that the next revision is actually better.",
    evidence: [
      { label: "Bridge Building Competition", href: "/projects/bridge-building-competition/" },
      { label: "Hybrid Health Supply Network", href: "/projects/hybrid-health-supply-network/" },
    ],
  },
];


const outputs = [
  "Requirements & acceptance criteria",
  "Concept selection & CAD definition",
  "Prototype & assembly",
  "Measurement & verification",
  "Data interpretation & failure analysis",
  "Design revision & retest",
];

function TechnicalDrawing({ active }: { active: number | null }) {
  return (
    <svg viewBox="0 0 480 300" className={styles.drawing} role="img" aria-label="Illustrative mechanical assembly drawing; selected engineering stage highlights a related design activity">
      <g className={styles.guide}>
        <path d="M24 150H456M240 18V282M90 240 390 66M90 66 390 240" strokeDasharray="4 6" />
        <circle cx="240" cy="150" r="112" strokeDasharray="2 6" />
        <path d="M25 45V25H45M435 25H455V45M25 255V275H45M435 275H455V255" />
      </g>
      <g className={styles.hardware}>
        <path className={styles.baseFace} d="M78 190 264 116 404 186 218 262Z" />
        <path d="M78 190V202L218 275 404 198V186M218 262V275" />
        <path className={styles.sideFace} d="M139 135 218 174 218 240 139 200Z" />
        <path className={styles.sideFace} d="M218 174 340 125 340 190 218 240Z" />
        <path className={styles.topFace} d="M139 135 261 86 340 125 218 174Z" />
        <path d="M158 135 261 95 321 125 218 165Z" />
        <ellipse cx="240" cy="128" rx="30" ry="12" />
        <ellipse cx="240" cy="128" rx="18" ry="7" />
        <path d="M152 157 205 183V217L152 191Z M233 182 325 145V184L233 222Z" />
        <path d="M241 188 315 158M241 199 315 169M241 210 315 180" opacity=".45" />
        <ellipse cx="103" cy="193" rx="9" ry="4" /><ellipse cx="262" cy="132" rx="5" ry="2" />
        <ellipse cx="218" cy="250" rx="9" ry="4" /><ellipse cx="377" cy="189" rx="9" ry="4" />
        <path d="M99 193V197M214 250V254M373 189V193" />
      </g>
      {active === null && <g className={styles.idleMarks}><path d="M138 135 102 112H58M340 125 374 103H424M218 262V282H270"/><circle cx="138" cy="135" r="3"/><circle cx="340" cy="125" r="3"/><text x="57" y="105">GEOMETRY</text><text x="374" y="96">INTERFACE</text><text x="276" y="285">ASSEMBLY</text></g>}
      {active !== null && (
        <g key={active} className={styles.annotation}>
          {active === 0 && <><path pathLength="1" d="M78 190 57 204M218 262 197 276M57 204 197 276M57 197V211M197 269V283M139 135 120 126V191L139 200M120 126H105M120 191H105" /><text x="40" y="187">ENVELOPE</text><text x="95" y="264">REQUIREMENTS</text></>}
          {active === 1 && <><path pathLength="1" d="M139 135 261 86 340 125 218 174 139 135M218 174V240M240 128 310 69H410" /><ellipse cx="240" cy="128" rx="30" ry="12" /><text x="313" y="61">GEOMETRY</text></>}
          {active === 2 && <><path pathLength="1" d="M139 135V73L261 24 340 63V125M139 73 218 112 340 63M218 112V174M133 115 139 123 145 115M212 154 218 162 224 154M334 105 340 113 346 105" strokeDasharray="5 5"/><text x="281" y="30">ASSEMBLY</text></>}
          {active === 3 && <><path pathLength="1" d="M240 40V104M231 94 240 104 249 94M325 164 376 139H427M103 193 65 165H25" /><circle cx="325" cy="164" r="5"/><text x="252" y="51">LOAD</text><text x="374" y="131">MEASURE</text></>}
          {active === 4 && <><path pathLength="1" d="M218 240 280 265H362M368 266V209M368 266H451M374 247 386 240 396 246 412 225 425 232 443 216"/><circle cx="218" cy="240" r="6"/><text x="367" y="201">RESPONSE</text></>}
          {active === 5 && <><path pathLength="1" d="M139 135 261 86 340 125M129 132 261 77 350 122 218 180Z" strokeDasharray="5 4"/><path pathLength="1" d="M340 125 379 88H443M217 250 257 226"/><circle cx="217" cy="250" r="14"/><text x="377" y="80">REVISION</text></>}
        </g>
      )}
    </svg>
  );
}

export function EngineeringProcess() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const close = (index: number) => {
    setActiveIndex(null);
    buttons.current[index]?.focus();
  };
  return (
    <section className={styles.process} id="engineering-process" aria-labelledby="process-title">
      <div className={`site-shell ${styles.shell}`}>
        <header className={styles.header}>
          <div>
            <TechnicalLabel>ENGINEERING PROCESS</TechnicalLabel>
            <h2 id="process-title">Iterate to <span>better solutions.</span></h2>
          </div>
          <p>From defining requirements to evaluating hardware, every iteration is guided by evidence and the next engineering decision.</p>
        </header>
        <div className={styles.workspace}>
          <div className={styles.method}>
            <div className={styles.panelHeader}><span>WORKFLOW / 06 STAGES</span><span>SELECT TO EXPLORE</span></div>
            <ol className={styles.stages}>
              {stages.map((stage,index) => {
                const active = activeIndex === index;
                const id = `engineering-stage-${index + 1}`;
                return (
                  <li key={stage.name} className={styles.stage} data-active={active}>
                    <button ref={node => { buttons.current[index] = node; }} type="button" className={styles.trigger} aria-expanded={active} aria-controls={id} onClick={() => setActiveIndex(active ? null : index)}>
                      <span className={styles.number}>{String(index + 1).padStart(2,"0")}</span>
                      <span className={styles.stageName}>{stage.name}</span>
                      <span className={styles.stageDetail}>{stage.detail}</span>
                      <span className={styles.expand} aria-hidden="true" />
                    </button>
                    <div id={id} className={styles.drawer} aria-hidden={!active} inert={!active} onKeyDown={event => { if (event.key === "Escape" && active) close(index); }}>
                      <div className={styles.drawerInner}>
                        <div className={styles.details}>
                          <p>{stage.summary}</p>
                          <span className={styles.evidenceLabel}>APPLIED IN</span>
                          <div className={styles.links}>{stage.evidence.map(item => <a key={item.label} href={withBasePath(item.href)}>{item.label}<span aria-hidden="true">↗</span></a>)}</div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
            <div className={styles.loop}><span aria-hidden="true">↳</span> FEEDBACK TO THE NEXT ITERATION <span aria-hidden="true">↺</span></div>
          </div>
          <figure className={styles.visual}>
            <div className={styles.panelHeader}><span>ENGINEERING STUDY</span><span>FIG. 01 / ISOMETRIC</span></div>
            <div className={styles.drawingArea}>
              <TechnicalDrawing active={activeIndex}/>
              <span className={styles.drawingNote}>ILLUSTRATIVE SCHEMATIC / NOT TO SCALE</span>
            </div>
            <figcaption className={styles.visualCaption} aria-live="polite">
              <span className={styles.captionIndex}>{activeIndex === null ? "00 / OVERVIEW" : `${String(activeIndex + 1).padStart(2,"0")} / ${stages[activeIndex].name.toUpperCase()}`}</span>
              <strong key={activeIndex ?? "overview"}>{activeIndex === null ? "A repeatable engineering cycle" : outputs[activeIndex]}</strong>
              <span>{activeIndex === null ? "Select a stage to explore the method and related project evidence." : "Selected stage · See the related project evidence in the workflow."}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
