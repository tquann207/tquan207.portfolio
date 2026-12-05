import Link from "next/link";
import { Footer } from "./footer";
import { Navbar } from "./navbar";
import { EngineeringProjectCard } from "./home-projects";
import { ProjectReturnBar } from "./project-return";
import { TechnicalLabel } from "./technical-label";
import { earlyProjects, engineeringProjects } from "@/content/site";
import { ActionIcon } from "./action-icon";
export function ProjectsArchive(){return <div className="portfolio-dark archive-dark"><Navbar/><ProjectReturnBar/><main id="main-content" className="section-space" tabIndex={-1}><div className="site-shell"><header className="dark-section-header"><div><TechnicalLabel>ENGINEERING WORK / ARCHIVE</TechnicalLabel><h1>Project collection.</h1></div><p>Mechanical design, experimental engineering and early competition work.</p></header><section aria-labelledby="selected-engineering"><h2 id="selected-engineering" className="archive-group-heading">Selected engineering projects</h2><div className="engineering-card-grid">{engineeringProjects.map(project=><EngineeringProjectCard key={project.slug} project={project}/>)}</div></section><section className="early-project-section" aria-labelledby="early-stem"><h2 id="early-stem" className="archive-group-heading">Early STEM competitions</h2><p>School team projects and competition milestones, 2021–2024.</p><div className="early-project-list">{earlyProjects.map(project=><article id={project.slug} key={project.slug}><span>{project.overview.year}</span><div><h3><Link href={`/projects/${project.slug}/`}>{project.title}</Link></h3><p>{project.role}</p></div><strong>{project.overview.highlight.value}</strong><Link href={`/projects/${project.slug}/`} aria-label={`View ${project.title}`}><ActionIcon name="next"/></Link></article>)}</div></section></div></main><Footer/></div>;}
