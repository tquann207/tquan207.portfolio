"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * A single, route-aware animation layer. Native document scroll is retained:
 * Lenis handles wheel inertia; GSAP observes the resulting scroll position.
 * No pinned content, transformed page wrappers, or hidden CSS-only content.
 */
export function PortfolioMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const rootElement = document.querySelector<HTMLElement>(".portfolio-dark");
    if (!rootElement) return;
    // Capture a non-null element for the asynchronous GSAP callbacks.
    const page: HTMLElement = rootElement;
    let disposed = false;
    let frame = 0;
    let revert = () => {};
    const updateProgress = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      page.style.setProperty("--reading-progress", String(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0));
    };
    const scheduleProgress = () => { if (!frame) frame = requestAnimationFrame(updateProgress); };
    updateProgress();
    window.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", scheduleProgress);

    // Import only in the browser; a failed JS request leaves all content readable.
    async function installMotion() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      revert = () => mm.revert();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const select = (selector: string, root: ParentNode = page) =>
          Array.from(root.querySelectorAll<HTMLElement>(selector));
        const mobile = window.matchMedia("(max-width: 760px)").matches;
        const distance = mobile ? 14 : 26;

        // Above-the-fold entrance: preserve normal reading order.
        if (window.scrollY < 80 && !window.location.hash) {
          const hero = page.querySelector<HTMLElement>(".hero-fullbleed");
          if (hero) {
            const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: .72 } });
            const intro = select(".hero-intro-meta, .hero-title > span, .hero-focus", hero);
            const affiliations = select(".hero-affiliation", hero);
            const actions = select(".hero-actions, .hero-contact", hero);
            const portrait = select(".hero-original-cutout", hero);
            const signature = select(".hero-design-signature > span, .hero-design-signature strong > span", hero);
            if (intro.length) tl.fromTo(intro, { y: distance, opacity: .22 }, { y: 0, opacity: 1, stagger: .10, clearProps: "transform,opacity" }, 0);
            if (portrait.length) tl.fromTo(portrait, { y: 18, opacity: .35 }, { y: 0, opacity: 1, duration: 1.05, clearProps: "transform,opacity" }, .05);
            if (affiliations.length) tl.fromTo(affiliations, { y: 14, opacity: .35 }, { y: 0, opacity: 1, stagger: .085, clearProps: "transform,opacity" }, .32);
            if (actions.length) tl.fromTo(actions, { y: 12, opacity: .45 }, { y: 0, opacity: 1, stagger: .08, clearProps: "transform,opacity" }, .56);
            if (signature.length) tl.fromTo(signature, { y: 16, opacity: .35 }, { y: 0, opacity: 1, stagger: .11, clearProps: "transform,opacity" }, .25);
          } else {
            const title = select(".case-title-block, .archive-dark .dark-section-header, .resume-web-header");
            if (title.length) gsap.fromTo(title, { y: 22, opacity: .4 }, { y: 0, opacity: 1, duration: .75, ease: "power3.out", clearProps: "transform,opacity" });
            const details = select(".case-intro-copy, .case-concept-art, .case-media, .case-quick-panel");
            if (details.length) gsap.fromTo(details, { y: 20, opacity: .45 }, { y: 0, opacity: 1, duration: .78, delay: .12, stagger: .10, ease: "power3.out", clearProps: "transform,opacity" });
          }
        }

        // One-shot reveals at the viewport edge. Elements already in view
        // are left visible on deep links, history restores, and hydration.
        function reveal(trigger: HTMLElement, targets: HTMLElement[], stagger = .07) {
          if (!targets.length || trigger.getBoundingClientRect().top < window.innerHeight * .92) return;
          gsap.fromTo(targets,
            { y: distance, opacity: .25 },
            {
              y: 0, opacity: 1, duration: mobile ? .55 : .76,
              ease: "power3.out", stagger, immediateRender: false,
              clearProps: "transform,opacity",
              scrollTrigger: { trigger, start: "top 97%", once: true },
            }
          );
        }

        // Avoid animating a parent and its children with competing transforms.
        select(".dark-section-header, .archive-group-heading, .about-copy, .leadership-story, .awards-list, .dark-contact-intro, .case-chapter-heading, .case-navigation-heading").forEach(el => reveal(el, [el]));
        select(".audit-experience").forEach(el => reveal(el, select(":scope > header, :scope > .audit-experience-metrics, :scope > p, :scope > .audit-experience-contributions, :scope > .audit-experience-workstreams", el), .09));
        select(".engineering-card-grid").forEach(grid => {
          // Artwork/body are animated independently from the card's CSS hover.
          const cards = select(":scope > .engineering-project-card", grid);
          cards.forEach(card => reveal(card, select(":scope > .engineering-card-art, :scope > .engineering-card-body", card), .10));
        });
        select(".skill-group, .early-project-list > article, .case-section, .case-tools, .case-metric-band").forEach(el => reveal(el, [el]));
        select(".case-navigation-grid > a").forEach(el => reveal(el, select(".case-navigation-card-copy", el)));
      });

      // Subtle, scroll-linked light drift only on larger screens. This
      // decorative layer is independent of the text, portrait, and marquee.
      mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
        const hero = page.querySelector<HTMLElement>(".hero-fullbleed");
        const light = hero?.querySelector<HTMLElement>(".hero-backdrop-light");
        if (hero && light) gsap.fromTo(light,
          { scale: 1.03, yPercent: 0 },
          {
            scale: 1.10, yPercent: 8, ease: "none",
            scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: .65 },
          }
        );
      });

      // Lenis publishes its native-scroll updates here; no second scroll engine.
      const sync = () => ScrollTrigger.update();
      window.addEventListener("portfolio:lenis-scroll", sync);
      const oldRevert = revert;
      revert = () => {
        window.removeEventListener("portfolio:lenis-scroll", sync);
        oldRevert();
      };
      ScrollTrigger.refresh();
    }
    void installMotion().catch(() => {
      // The animation layer is optional, never a requirement for navigation.
      revert();
    });

    return () => {
      disposed = true;
      revert();
      window.removeEventListener("scroll", scheduleProgress);
      window.removeEventListener("resize", scheduleProgress);
      if (frame) cancelAnimationFrame(frame);
      page.style.removeProperty("--reading-progress");
    };
  }, [pathname]);

  return null;
}
