import { About } from "./about";
import { Capabilities } from "./capabilities";
import { Experience } from "./experience";
import { Footer } from "./footer";
import { Hero } from "./hero";
import { Leadership } from "./leadership";
import { Navbar } from "./navbar";
import { ProjectOverview } from "./project-overview";

export function PortfolioHome() {
  return (
    <div className="portfolio-dark">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Experience />
        <ProjectOverview />
        <Capabilities />
        <Leadership />
        <About />
      </main>
      <Footer home />
    </div>
  );
}
