import assert from "node:assert/strict";
import test from "node:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const developmentPreviewMeta =
  /<meta(?=[^>]*\bname=["']codex-preview["'])(?=[^>]*\bcontent=["']development["'])[^>]*>/i;

test("renders development preview metadata", { skip: process.env.GITHUB_ACTIONS === "true" || !existsSync(new URL("../.openai/hosting.json", import.meta.url)) }, async () => {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  const response = await worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );

  assert.equal(response.status, 200);
  assert.match(
    response.headers.get("content-type") ?? "",
    /^text\/html\b/i,
  );
  assert.match(await response.text(), developmentPreviewMeta);
});


const standalone = existsSync(new URL("../out/index.html", import.meta.url));
test("project navigation follows the homepage order and always offers a return", { skip: !standalone }, () => {
  const root = fileURLToPath(new URL("../out/", import.meta.url));
  const base = "/tquan207.portfolio";
  const home = readFileSync(join(root, "index.html"), "utf8");
  const archive = readFileSync(join(root, "projects/index.html"), "utf8");
  const details = readdirSync(join(root, "projects"), { withFileTypes: true })
    .filter(entry => entry.isDirectory() && existsSync(join(root, "projects", entry.name, "index.html")))
    .map(entry => readFileSync(join(root, "projects", entry.name, "index.html"), "utf8"));
  assert.equal(details.length, 10, "All ten detail pages remain available");
  assert.ok(home.indexOf('id="experience"') < home.indexOf('id="projects"'));
  assert.ok(home.indexOf('id="projects"') < home.indexOf('id="about"'));
  for (const html of [home, archive, ...details]) {
    const navigation = html.match(/<nav\b[^>]*id="primary-navigation"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(navigation, "Primary navigation is rendered");
    const links = [...navigation.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g)];
    assert.deepEqual(links.map(link => link[2]), ["Experience", "Projects", "About", "Contact"]);
    assert.equal(links[1][1], `${base}/#projects`, "Projects must return to the homepage section");
  }
  assert.ok(!home.includes('class="project-return-bar"'), "Homepage introduction stays unchanged");
  assert.ok(!home.includes('id="engineering-process"'), "Standalone engineering process is removed from the homepage");
  for (const html of [archive, ...details]) {
    const bar = html.match(/<nav\b[^>]*class="project-return-bar"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(bar?.includes(`href="${base}/#projects"`), "Visible return link works without browser history or JavaScript");
    assert.ok(bar.includes("Back to home"));
  }
  for (const html of details) {
    const returnLinks = [...html.matchAll(/<a\b[^>]*class="[^"]*\bproject-return-link\b[^"]*"[^>]*href="([^"]+)"[^>]*>/g)];
    assert.equal(returnLinks.length, 1, "Each detail page provides exactly one return control");
    assert.equal(returnLinks[0][1], `${base}/#projects`, "Return link leads directly to the homepage project section");
    assert.ok(!html.includes("project-return-bottom"), "No duplicate bottom return control remains");
    assert.ok(html.includes('class="next-project"'), "Continue-to-next-project navigation remains available");
    assert.match(html, /<ul class="case-points"[^>]*><li>/, "Project narratives use semantic bullet lists");
    assert.ok(html.includes('id="engineering-process"'), "Project-specific process has a stable fragment");
    assert.ok(html.includes("How I worked"), "All project pages explain documented contributions");
    assert.ok(!html.includes('class="case-subnumber"'), "Section headings have no decorative numbers");
    assert.ok(!html.includes('class="case-workflow-number"'), "Workflow steps have no decorative numbers");
    assert.ok(!html.includes("Supporting evidence to add"), "Editorial checklist is not public");
    if (html.includes('class="case-workflow-list"')) {
      assert.match(html, /<h4>[^<]+<\/h4><ul class="case-points"/, "Workflow steps introduce their own bullet lists");
    }
  }
});

test("GitHub Pages export preserves local routes, files, and fragment targets", { skip: !standalone }, () => {
  const root = fileURLToPath(new URL("../out/", import.meta.url));
  const base = "/tquan207.portfolio";
  const htmlFiles = readdirSync(root, { recursive: true }).filter(path => path.endsWith(".html"));
  assert.ok(htmlFiles.includes("index.html"), "Homepage must be exported");
  assert.ok(htmlFiles.includes("projects/index.html"), "Project archive must be exported");
  assert.ok(!htmlFiles.some(path => path.includes("__qa") || path.includes("__baseline")), "QA fixtures must not ship");
  for (const path of htmlFiles) {
    const html = readFileSync(join(root, path), "utf8");
    assert.doesNotMatch(html, /[←→↗↘↓↑]/u, `${path}: use action icons instead of arrow characters`);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${path}: one page heading`);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(new Set(ids).size, ids.length, `${path}: duplicate IDs`);
    for (const [, value] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(?:https?:|mailto:|tel:|data:|blob:)/.test(value)) continue;
      const url = new URL(value.replaceAll("&amp;", "&"), `https://example.test${base}/${path}`);
      assert.ok(url.pathname === base || url.pathname.startsWith(`${base}/`), `${path}: missing GitHub base path in ${value}`);
      let target = join(root, decodeURIComponent(url.pathname.slice(base.length)));
      if (url.pathname.endsWith("/") || url.pathname === base) target = join(target, "index.html");
      if (!existsSync(target) && !target.includes(".")) target = join(target, "index.html");
      assert.ok(existsSync(target), `${path}: missing ${relative(root, target)} for ${value}`);
      if (url.hash && target.endsWith(".html")) {
        const targetHtml = readFileSync(target, "utf8");
        assert.ok(targetHtml.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `${path}: missing fragment ${value}`);
      }
    }
  }
});

test("NVH is discoverable from projects and embedded skills with résumé-backed details", { skip: !standalone }, () => {
  const root = fileURLToPath(new URL("../out/", import.meta.url));
  const home = readFileSync(join(root, "index.html"), "utf8");
  const archive = readFileSync(join(root, "projects/index.html"), "utf8");
  const detail = readFileSync(join(root, "projects/nvh-test-rig/index.html"), "utf8");
  for (const html of [home, archive]) {
    assert.ok(html.includes('id="smart-delivery-box"'));
    assert.ok(html.includes('id="hybrid-health-supply-network"'));
    assert.ok(html.includes('id="formula-sae-quick-jack"'));
  }
  const capabilities = home.match(/<section\b[^>]*class="capabilities-section[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(capabilities?.includes('href="/tquan207.portfolio/projects/nvh-test-rig/#data-acquisition"'));
  assert.ok(capabilities.includes('href="/tquan207.portfolio/projects/nvh-test-rig/#signal-analysis"'));
  assert.ok(!capabilities.includes("Project-specific implementation evidence to add."));
  for (const text of ["Personal Project", "Jan 2026", "ESP32", "ADXL345", "Hall sensor", "FFT", 'id="data-acquisition"', 'id="signal-analysis"']) assert.ok(detail.includes(text), text);
  assert.ok(detail.includes("I have not published comparative results"));
});

test("audit changes: current resume, featured selection and dark archive", {skip: !standalone}, () => {
 const root=fileURLToPath(new URL("../out/",import.meta.url));
 const home=readFileSync(join(root,"index.html"),"utf8"), archive=readFileSync(join(root,"projects/index.html"),"utf8");
 assert.equal((home.match(/class="engineering-project-card"/g)??[]).length,3);
 assert.ok(archive.includes("archive-dark")&&archive.includes("Early STEM competitions")&&archive.includes('id="nvh-test-rig"'));
 assert.ok(home.includes("Mechanical Engineering student at the University of Cincinnati")&&home.includes("Kelvin resistance measurement study")&&home.includes("Aluminum potting fixture"));
 assert.ok(!home.includes('class="dark-contact-form"'));
 assert.ok(home.includes("Certified SOLIDWORKS Professional (CSWP)"));
 assert.ok(home.includes("Engineering in <span>action.</span>"));
 const resume=readFileSync(join(root,"resume/index.html"),"utf8");
 assert.ok(resume.includes("Nov 2026")&&resume.includes("120 readings"));
 assert.ok(home.includes('href="/tquan207.portfolio/resume/"')||home.includes('href="/tquan207.portfolio/resume/quan-tran-resume.pdf"'));
});

test("case study titles occupy a full-width heading block", {skip: !standalone}, () => {
  const root=fileURLToPath(new URL("../out/", import.meta.url));
  const dirs=readdirSync(join(root,"projects"),{withFileTypes:true}).filter(e=>e.isDirectory()&&existsSync(join(root,"projects",e.name,"index.html")));
  assert.equal(dirs.length,10);
  for(const entry of dirs){
    const html=readFileSync(join(root,"projects",entry.name,"index.html"),"utf8");
    const title=html.match(/<h1 class="case-page-title">([^<]+)<\/h1>/);
    assert.ok(title,entry.name+": shared title class and unsplit text");
    assert.ok(html.indexOf('class="case-title-block"')<html.indexOf('class="case-intro"'),entry.name+": title precedes split layout");
  }
});


test("hero availability and verified resume download", {skip: !standalone}, () => {
 const root=fileURLToPath(new URL("../out/",import.meta.url));
 const home=readFileSync(join(root,"index.html"),"utf8");
 // React inserts comment boundaries between adjacent server-rendered text nodes.
 const visibleHtml=home.replace(/<!--[\s\S]*?-->/g,"");
 assert.ok(visibleHtml.includes("Available for Summer 2027 co-op"));
 assert.ok(visibleHtml.includes("Graduation: May 2030"));
 assert.match(visibleHtml, /<figcaption class="hero-design-signature">[\s\S]*?<strong><span>DESIGN &amp;<\/span><span>INNOVATION\.<\/span><\/strong><\/figcaption>/);
 if(process.env.NEXT_PUBLIC_RESUME_PDF_VERIFIED==="1"){
   assert.ok(existsSync(join(root,"resume/quan-tran-resume.pdf")));
   const links=[...visibleHtml.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)];
   assert.ok(links.some(([,attrs,label])=>attrs.includes('href="/tquan207.portfolio/resume/quan-tran-resume.pdf"')&&attrs.includes('download="Quan Tran Resume.pdf"')&&label.startsWith("Download résumé")), "Verified PDF has a real download link");
 }
});


test("smooth scroll is progressive enhancement and retains native links", {skip: !standalone}, () => {
  const root=fileURLToPath(new URL("../out/",import.meta.url));
  const home=readFileSync(join(root,"index.html"),"utf8");
  assert.match(home, /<a class="hero-scroll-cue" href="#experience"/);
  assert.match(home, /<a class="skip-link" href="#main-content"/);
  assert.ok(home.includes('id="experience"'));
  assert.ok(home.includes('href="#top"'));
});


test("GSAP motion preserves content without client JavaScript", {skip: !standalone}, () => {
  const root=fileURLToPath(new URL("../out/",import.meta.url));
  const home=readFileSync(join(root,"index.html"),"utf8");
  const study=readFileSync(join(root,"projects/kelvin-resistance-method-study/index.html"),"utf8");
  assert.ok(home.includes('class="hero-title"') && home.includes('class="audit-experience"'));
  assert.ok(home.includes('class="engineering-card-grid"'));
  assert.ok(study.includes('class="case-page-title"') && study.includes('class="case-chapter-heading"'));
  assert.ok(!home.includes('data-motion-hidden="true"'));
});


test("Bearcat uses a three-workstream layout with the linked case study first", {skip: !standalone}, () => {
  const root=fileURLToPath(new URL("../out/",import.meta.url));
  const home=readFileSync(join(root,"index.html"),"utf8");
  const html=home.replace(/<!--[\s\S]*?-->/g,"");
  const start=html.indexOf('class="audit-experience-workstreams bearcat-work-grid"');
  assert.ok(start>=0);
  const end=html.indexOf("</article>",start);
  assert.ok(end>start);
  const block=html.slice(start,end);
  assert.equal((block.match(/class="bearcat-featured-work"/g)??[]).length,1);
  assert.equal((block.match(/class="bearcat-supporting-work"/g)??[]).length,2);
  assert.ok(block.indexOf("Quick-jack redesign")<block.indexOf("Motor test bench"));
  assert.ok(block.includes("LiDAR sensor evaluation"));
  assert.ok(block.includes('href="/tquan207.portfolio/projects/formula-sae-quick-jack/"'));
  assert.ok(!block.includes("Brake-line integration"));
});
