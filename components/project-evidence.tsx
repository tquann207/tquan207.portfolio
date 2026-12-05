import type { Project } from "@/content/site";
import { getCaseDetails } from "@/content/case-studies";

export function ProjectEvidence({ project, compact = false, showFigureNumber = true }: { project: Project; compact?: boolean; showFigureNumber?: boolean }) {
  const detail = getCaseDetails(project);
  const rows = detail?.requirements.slice(0, compact ? 3 : undefined) ?? [];
  return (
    <figure className={`evidence-sheet${compact ? " evidence-sheet--compact" : ""}`}>
      <figcaption><span>{showFigureNumber && `FIG. ${project.number} / `}{compact ? "ENGINEERING SNAPSHOT" : "DESIGN INPUTS & TEST CONDITIONS"}</span></figcaption>
      {rows.length ? <dl className="evidence-rows">{rows.map(row => <div key={row.check}><dt>{row.check}</dt><dd>{row.specification}{!compact && <small>{row.basis}</small>}</dd></div>)}</dl> : <p>{project.summary}</p>}
      <div className="evidence-sheet__tools">{project.tools.slice(0, 3).map(tool => <span key={tool}>{tool}</span>)}</div>
      <p className="figure-note">{compact ? "Project scope and design inputs" : "Design targets and test conditions are distinguished from demonstrated results."}</p>
    </figure>
  );
}
