"use client";

import { useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { projects, type Project } from "@/content/site";
import { withBasePath } from "@/content/site-config";
import { TechnicalLabel } from "./technical-label";
import { ActionIcon } from "./action-icon";

// Original illustrative line drawings, not photographs or measured CAD.
function ProjectDrawing({ slug }: { slug: string }) {
  return <svg viewBox="0 0 320 300" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <g opacity=".35" strokeDasharray="4 7"><path d="M15 150H305M160 15V285"/><circle cx="160" cy="150" r="110"/><circle cx="160" cy="150" r="90"/></g>
    {slug === "smart-delivery-box" ? <g><path d="M60 105 174 59 264 110 151 157Z M60 105V221L151 263 264 215V110M151 157V263M77 120V207L135 234V147M168 170 248 137V204L168 239Z"/><path d="M187 172 221 158V177L187 191Z M94 161 118 172"/><circle cx="122" cy="186" r="4"/></g>
    : slug === "nvh-test-rig" ? <g><path d="M32 209 189 245 288 194 129 160Z M32 209V226L189 263 288 212V194M189 245V263M82 174V122H178V195M82 122 108 102H205V175L178 195"/><ellipse cx="178" cy="155" rx="26" ry="38"/><path d="M205 154H248M248 133V176M239 133H263V176H239Z M38 65H78L89 43 107 83 121 53 139 65H192"/></g>
    : slug === "hybrid-health-supply-network" ? <g><path d="M160 102 207 125 160 151 112 125Z M160 151V203L207 178V125M112 125V178L160 203M160 102 83 62M160 102 237 62M112 125 65 186M207 125 255 186"/><ellipse cx="83" cy="62" rx="46" ry="13"/><ellipse cx="237" cy="62" rx="46" ry="13"/><ellipse cx="65" cy="186" rx="46" ry="13"/><ellipse cx="255" cy="186" rx="46" ry="13"/><path d="M137 214H183V242H137Z M160 220V236M152 228H168"/></g>
    : slug === "f-race" ? <g><path d="M49 178 85 128 151 115 189 80 219 80 242 127 284 146 290 191H38Z M92 128 107 91 158 91 176 112M98 148H222M139 148 160 124 198 124 216 148M49 178H290"/><circle cx="92" cy="194" r="30"/><circle cx="244" cy="194" r="30"/><circle cx="92" cy="194" r="13"/><circle cx="244" cy="194" r="13"/><path d="M28 130H62M23 146H48"/></g>
    : slug === "bridge-building-competition" ? <g><path d="M25 220H295V232H25Z M38 220 73 105H247L282 220M38 220 73 105 108 220 143 105 178 220 213 105 248 220 282 220M73 105 108 220 143 105 178 220 213 105 248 220M38 241V255H68V241M252 241V255H282V241M73 105H247"/><path d="M35 80H285M35 74V86M285 74V86"/></g>
    : slug === "water-jet-car" ? <g><path d="M40 194H280V214H40Z M86 194 110 105H220L248 194M110 105 95 86H235L220 105M136 112V180M151 112V180M166 112V180M181 112V180M196 112V180"/><circle cx="83" cy="219" r="27"/><circle cx="241" cy="219" r="27"/><path d="M95 86H72V104H95M67 92 26 75M67 98 17 98M67 104 26 121"/></g>
    : <g><path d="M160 24Q123 65 123 105V202H197V105Q197 65 160 24ZM123 145 83 197V238L123 202M197 145 237 197V238L197 202M142 202V220H178V202M136 115H184V153H136Z"/><path d="M146 228 137 271M160 228V282M174 228 183 271"/><circle cx="160" cy="134" r="12"/></g>}
    <g opacity=".55"><path d="M16 32H48M16 32V64M304 32H272M304 32V64M16 268H48M16 268V236M304 268H272M304 268V236"/></g>
  </svg>;
}

function AccordionProject({project,active,onSelect}: {project:Project;active:boolean;onSelect:()=>void}) {
  const image = project.media?.[0];
  const id = "home-project-panel-" + project.slug;
  return <article className="project-folio" id={project.slug} data-active={active}>
    <div className="dark-project-art">
      {image ? <img src={withBasePath(image.src)} alt={image.alt} loading="lazy"/> : <ProjectDrawing slug={project.slug}/>}
    </div>
    <button className="dark-project-trigger" type="button" aria-expanded={active} aria-controls={id} onClick={onSelect} aria-label={"Show " + project.title}>
      <span>{project.number}</span><span className="dark-project-rail-title">{project.shortTitle}</span><span className="dark-project-plus" aria-hidden="true">{active ? "−" : "+"}</span>
    </button>
    <div className="dark-project-panel" id={id} aria-hidden={!active}>
      <div className="dark-project-copy">
        <span className="dark-kicker">{project.overview.category} / {project.overview.year}</span>
        <h3>{project.title}</h3><p className="dark-project-role">{project.role}</p>
        <p className="dark-project-summary">{project.summary}</p>
        <div className="dark-project-metric"><strong>{project.overview.highlight.value}</strong><span>{project.overview.highlight.label}</span></div>
        <Link href={`/projects/${project.slug}/`} className="dark-project-link" tabIndex={active ? 0 : -1}>View case study <ActionIcon name="next"/></Link>
        {!image && <span className="dark-project-note">Illustrative schematic</span>}
      </div>
    </div>
  </article>;
}

export function HomeProjects() {
  const [active,setActive]=useState(0);
  function handleKeys(event:KeyboardEvent<HTMLDivElement>) {
    if (!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(event.key) || !(event.target instanceof HTMLButtonElement)) return;
    event.preventDefault();
    const next=event.key==="Home"?0:event.key==="End"?projects.length-1:(active+(["ArrowRight","ArrowDown"].includes(event.key)?1:-1)+projects.length)%projects.length;
    setActive(next);
    event.currentTarget.querySelectorAll<HTMLButtonElement>(".dark-project-trigger")[next]?.focus();
  }
  return <div className="site-shell">
    <header className="dark-section-header"><div><TechnicalLabel>ENGINEERING PROJECTS &amp; COMPETITIONS</TechnicalLabel><h2 id="project-overview-title">Featured <span>projects.</span></h2></div><p>Explore the design decisions, physical builds, and measurable results behind each project.</p></header>
    <div className="dark-project-accordion" onKeyDown={handleKeys}>
      {projects.map((project,index)=><AccordionProject key={project.slug} project={project} active={index===active} onSelect={()=>setActive(index)}/>)}
    </div>
    <div className="dark-project-footer"><span>{String(projects.length).padStart(2,"0")} PROJECTS / SELECT TO EXPLORE</span><Link href="/projects/">View complete archive <ActionIcon name="next"/></Link></div>
  </div>;
}
