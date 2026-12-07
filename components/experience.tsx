import Link from "next/link";
import { bearcatHighlights, boschMetrics, profile } from "@/content/site";
import { withBasePath } from "@/content/site-config";
import { TechnicalLabel } from "./technical-label";
import { ActionIcon } from "./action-icon";
export function Experience(){return <section id="experience" className="experience-section section-space" aria-labelledby="experience-title"><div className="site-shell">
<header className="dark-section-header"><div><TechnicalLabel>ENGINEERING EXPERIENCE</TechnicalLabel><h2 id="experience-title">Engineering in <span>action.</span></h2></div><p>Automotive validation and mechanical design work in a university Formula SAE electric team.</p></header>
<div className="audit-experience-stack">
<article className="audit-experience"><header><img src={withBasePath("/brands/bosch-logo.webp")} alt="Bosch" width="260" height="76" loading="lazy"/><div><h3>Testing &amp; Validation Engineer Intern</h3><p>Bosch Automotive R&amp;D Center Vietnam · Components &amp; Connector Engineering</p><p>{profile.boschTimeline} · Ho Chi Minh City, Vietnam</p></div></header>
<div className="audit-experience-metrics">{boschMetrics.map(metric=><div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>
<p>I executed mechanical, electrical, sealing, environmental and durability tests per USCAR-2, LV214 and JOEM specifications. I configured specimens, fixtures and measurement equipment, supported laboratory organization and 5S, and analyzed data and failure behavior against acceptance criteria.</p>
<div className="audit-experience-contributions"><Link href="/projects/kelvin-resistance-method-study/"><strong>Kelvin resistance measurement study</strong><span>20 samples · 120 readings · paired t-tests · adjustable fixture concept</span><span className="audit-experience-link">View case study <ActionIcon name="next"/></span></Link><Link href="/projects/aluminum-potting-fixture/"><strong>Aluminum potting fixture</strong><span>10 kg target payload · positioning and ergonomics · supplier feasibility</span><span className="audit-experience-link">View case study <ActionIcon name="next"/></span></Link></div></article>
<article className="audit-experience"><header><img src={withBasePath("/brands/bearcats-racing-logo.png")} alt="Bearcat Electric Racing" width="398" height="140" loading="lazy"/><div><h3>{profile.bearcatRole}</h3><p>Bearcat Electric Racing · University of Cincinnati · Formula SAE</p><p>{profile.bearcatTimeline} · Cincinnati, Ohio</p></div></header>
<div className="audit-experience-metrics">{[{value:"20,000 rpm",label:"Motor test-bench design target"},{value:"185 kg",label:"Quick-jack vehicle mass target"},{value:"2",label:"LiDAR models evaluated"},{value:"1.1 m",label:"Modeled mounting height"}].map(metric=><div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>
<div className="audit-experience-workstreams bearcat-work-grid">
  {[...bearcatHighlights].sort((a,b)=>Number(b.title==="Quick-jack redesign")-Number(a.title==="Quick-jack redesign")).map(item=>{
    const featured=item.title==="Quick-jack redesign";
    return <div key={item.title} className={featured?"bearcat-featured-work":"bearcat-supporting-work"}>
      {featured&&<span className="bearcat-featured-label"><i aria-hidden="true"/> FEATURED CASE STUDY</span>}
      <h4>{item.title}</h4>
      <p>{item.detail}</p>
      {featured&&<Link className="audit-experience-link bearcat-case-link" href="/projects/formula-sae-quick-jack/">View case study <ActionIcon name="next"/></Link>}
    </div>;
  })}
</div>
<p className="audit-experience-note bearcat-scope-note">The mass and speed are design targets, not demonstrated test results.</p></article>
</div></div></section>;}
