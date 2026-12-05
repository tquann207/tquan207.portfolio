import { ActionIcon } from "./action-icon";
import Link from "next/link";
import { projects, type Project } from "@/content/site";
import { getCaseDetails, getProjectWorkflow } from "@/content/case-studies";
import { withBasePath } from "@/content/site-config";
import { Footer } from "./footer";
import { Navbar } from "./navbar";
import { ProjectEvidence } from "./project-evidence";
import { ProjectMediaSlider } from "./project-media-slider";
import { ProjectReturnBar } from "./project-return";
import { TechnicalLabel } from "./technical-label";
import "./case-study-dark.css";

const sections = [
  ["problem", "Problem"], ["requirements", "Requirements"], ["my-role", "My role"],
  ["engineering-process", "How I worked"], ["design-decisions", "Design decisions"],
  ["build", "Build"], ["validation", "Validation"], ["results", "Results"],
  ["iteration", "Failure / iteration"], ["takeaway", "Engineering takeaway"],
] as const;

const chapters = [
  { id: "overview", label: "Context & objectives", items: ["problem", "my-role", "requirements"] },
  { id: "development", label: "Design & development", items: ["engineering-process", "design-decisions", "build"] },
  { id: "verification", label: "Testing & results", items: ["validation", "results"] },
  { id: "reflection", label: "Iteration & takeaway", items: ["iteration", "takeaway"] },
];

function CasePoints({ items, id }: { items: string[]; id?: string }) {
  return <ul className="case-points" id={id}>{items.map((item, index) => <li key={index}>{item}</li>)}</ul>;
}

function ProjectMetrics({ project }: { project: Project }) {
  return <dl className="case-snapshot-metrics" style={{"--metric-count":project.metrics.length} as React.CSSProperties}>
    {project.metrics.map(m => <div key={m.label}>
      <dt>{m.label}</dt><dd>{m.value}</dd>
      <span>{m.kind === "test" ? "Test scope" : m.kind === "reported" ? "Reported result" : "Project context"}</span>
    </div>)}
  </dl>;
}

export function ProjectCaseStudy({ project }: { project: Project }) {
  const detail = getCaseDetails(project);
  const workflow = getProjectWorkflow(project);
  const index = projects.findIndex(p => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const media = project.media?.filter(item => item.src) ?? [];
  const metadata = [["My role", project.role], ...(project.teamSize ? [["Team", project.teamSize]] : []), ["Timeline", project.timeline], ["Location", project.location]];
  const narrative: Record<string, string[] | undefined> = detail ? {
    problem: detail.problem, "my-role": detail.ownership,
    "design-decisions": detail.decisions, build: detail.build, validation: detail.validation,
    iteration: detail.iteration, takeaway: detail.takeaway,
  } : {};

  function renderSection(id: string) {
    const i = sections.findIndex(([key]) => key === id);
    const label = sections[i][1];
    return <section id={id} key={id} className="case-section" aria-labelledby={`title-${id}`}>
      <h3 id={`title-${id}`}>{label}</h3>
      {narrative[id] && <CasePoints items={narrative[id]!} id={id === "problem" && project.sections.some(s => s.id === "challenge") ? "challenge" : undefined} />}
      {id === "requirements" && <ProjectEvidence project={project} showFigureNumber={false} />}
      {id === "engineering-process" && <div className="case-workflow">
        <p className="case-workflow-intro">Project-specific steps and contributions, from the initial task to the documented outcome.</p>
        <ol className="case-workflow-list">{workflow.map(step => <li key={step.title} id={step.anchor} className="case-workflow-step">
          <div><h4>{step.title}</h4><CasePoints items={step.items} /></div>
        </li>)}</ol>
      </div>}
      {id === "results" && <>{project.sections.filter(s => s.id === "result").map(s => <CasePoints key={s.id} items={s.body} />)}<p className="documentation-note">{detail?.resultNote}</p></>}
      {id === "my-role" && project.role !== "Personal Project" && <p className="documentation-note">Ownership summary follows the current project record and downloadable résumé. Annotated artifacts should identify the parts and decisions I owned alongside teammates’ deliverables.</p>}
      {id === "takeaway" && detail && <details className="evidence-needed"><summary>Supporting evidence to add</summary><CasePoints items={detail.evidence} /></details>}
    </section>;
  }

  return <div className="portfolio-dark case-dark">
    <Navbar /><ProjectReturnBar />
    <main id="main-content" className="case-study" tabIndex={-1}>
      <header className="case-hero site-shell">
        <div className="case-hero__topline">
          <TechnicalLabel>{detail ? "ENGINEERING CASE STUDY" : "COMPETITION RECORD"}</TechnicalLabel>
        </div>
        <div className="case-intro" data-media={media.length > 0}>
          <div className="case-intro-copy">
            <span className="case-eyebrow">{project.overview.category} / {project.overview.year}</span>
            <h1>{project.title}</h1>
            <p className="case-summary">{project.summary}</p>
            <div className="project-categories">{project.categories.map(c => <span key={c}>{c}</span>)}</div>
            <dl className="case-metadata" style={{"--metadata-count":metadata.length} as React.CSSProperties}>{metadata.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </div>
          {media.length > 0 ? <section className="case-media" aria-label="Project images">
            <ProjectMediaSlider projectNumber={project.number} slides={media.map(item => ({src:withBasePath(item.src),alt:item.alt,label:item.label ?? project.title}))} />
          </section> : <aside className="case-quick-panel" aria-label="Project snapshot">
            <div className="case-panel-label"><span>PROJECT SNAPSHOT</span><ActionIcon name="document" /></div>
            <strong>{project.overview.highlight.value}</strong>
            <p>{project.overview.highlight.label}</p>
            <div className="case-quick-tools"><span>TOOLS / METHODS</span><div>{project.tools.map(tool => <span key={tool}>{tool}</span>)}</div></div>
          </aside>}
        </div>
        <section className="case-metric-band" aria-label="Project metrics">
          <div className="case-panel-label"><span>PROJECT AT A GLANCE</span><span>SCOPE &amp; REPORTED OUTCOMES</span></div>
          <ProjectMetrics project={project} />
        </section>
      </header>
      {detail ? <div className="case-layout site-shell">
        <details className="case-mobile-index"><summary>Explore case study · 4 chapters</summary><nav aria-label="Case study sections (mobile)">{chapters.map((c,i) => <a href={`#${c.id}`} key={c.id}><span className="case-index-number" aria-hidden="true">{String(i+1).padStart(2,"0")}</span>{c.label}</a>)}<a href="#project-tools"><span className="case-index-number" aria-hidden="true">05</span>Tools &amp; methods</a></nav></details>
        <nav className="case-index" aria-label="Case study sections">
          <span className="technical-label">CONTENTS</span>
          {chapters.map((c,i) => <a href={`#${c.id}`} key={c.id}><span className="case-index-number" aria-hidden="true">{String(i+1).padStart(2,"0")}</span>{c.label}</a>)}
          <a href="#project-tools"><span className="case-index-number" aria-hidden="true">05</span>Tools &amp; methods</a>
        </nav>
        <div className="case-sections">
          {chapters.map((chapter,i) => <div id={chapter.id} className="case-chapter" key={chapter.id}>
            <div className="case-chapter-heading"><span className="case-chapter-number" aria-hidden="true">{String(i+1).padStart(2,"0")}</span><h2>{chapter.label}</h2></div>
            {chapter.items.map(renderSection)}
          </div>)}
        </div>
      </div> : <div className="site-shell case-competition">
        <div className="case-chapter"><div className="case-chapter-heading"><span className="case-chapter-number" aria-hidden="true">01</span><h2>How I worked</h2></div>
          <div id="engineering-process" className="case-section"><h3>My contribution</h3><CasePoints items={["Participated as a member of the school STEM Club competition team. The available record does not specify my individual design, fabrication, or testing tasks."]} /></div>
          {project.sections.map(s => <section className="case-section" key={s.id} id={s.id}><h3>{s.title}</h3><CasePoints items={s.body} /></section>)}
          <p className="documentation-note">Design requirements, individual contributions, build records, and test evidence have not yet been provided. This page preserves the existing competition record.</p>
        </div>
      </div>}
      <section id="project-tools" className="site-shell case-tools" aria-label="Tools and methods"><TechnicalLabel><span className="case-tools-number" aria-hidden="true">{detail ? "05" : "02"}</span> TOOLS / METHODS</TechnicalLabel><div>{project.tools.map(tool => <span key={tool}>{tool}</span>)}</div></section>
      <nav className="site-shell case-project-navigation" aria-label="More projects">
        <div className="case-navigation-heading">
          <h2>Explore more projects.</h2>
          <Link className="case-all-projects" href="/projects/"><ActionIcon name="projects"/> All projects</Link>
        </div>
        <div className="case-navigation-grid">
          <Link className="case-previous-project" href={`/projects/${previous.slug}/`}>
            <div className="case-navigation-card-copy">
              <span className="case-navigation-direction">Previous project</span>
              <strong>{previous.title}</strong>
              <span className="case-navigation-category">{previous.overview.category} · {previous.overview.year}</span>
            </div>
            <span className="case-navigation-arrow" aria-hidden="true"><ActionIcon name="previous"/></span>
          </Link>
          <Link className="next-project" href={`/projects/${next.slug}/`}>
            <div className="case-navigation-card-copy">
              <span className="case-navigation-direction">Next project</span>
              <strong>{next.title}</strong>
              <span className="case-navigation-category">{next.overview.category} · {next.overview.year}</span>
            </div>
            <span className="case-navigation-arrow" aria-hidden="true"><ActionIcon name="next"/></span>
          </Link>
        </div>
      </nav>
    </main><Footer />
  </div>;
}
