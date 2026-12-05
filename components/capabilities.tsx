import { ActionIcon } from "./action-icon";
import Link from "next/link";
import { skillGroups } from "@/content/site";
import { TechnicalLabel } from "./technical-label";



export function Capabilities() {
  return <section className="capabilities-section section-space" aria-labelledby="capabilities-title"><div className="site-shell">
    <div className="section-heading"><TechnicalLabel>TECHNICAL CAPABILITIES</TechnicalLabel><h2 id="capabilities-title">Tools connected to engineering work.</h2><p>My focus is mechanical design, prototype development, test instrumentation and engineering data analysis. Explore selected examples of applied skills.</p></div>
    <div className="skill-groups">{skillGroups.map((group,i) => <div className="skill-group" key={group.label}><span className="technical-label">{String(i+1).padStart(2,"0")}</span><h3>{group.label}</h3><div><ul>{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul><div className="skill-evidence">{group.links.map(([label,href]) => <Link href={href} key={label}>{label} <span aria-hidden="true"><ActionIcon name="link" /></span></Link>)}</div></div></div>)}</div>
  </div></section>;
}
