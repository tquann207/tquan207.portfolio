"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * One document-level instance. Touch-only and reduced-motion users retain
 * native scrolling. No transformed wrapper, so sticky UI remains native.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(any-pointer: fine)");
    let lenis: Lenis | undefined;

    function configure() {
      lenis?.destroy();
      lenis = undefined;
      if (reduced.matches || !finePointer.matches) return;

      lenis = new Lenis({
        autoRaf: true,
        smoothWheel: true,
        syncTouch: false,
        // Slower convergence gives wheel scrolling a more noticeable glide.
        lerp: 0.05,
        wheelMultiplier: 1.12,
        infinite: false,
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
        anchors: false,
        prevent: (node) => node instanceof HTMLElement &&
          node.matches("input, textarea, select, [contenteditable='true'], [data-lenis-prevent]"),
      });
      lenis.on("scroll", () => window.dispatchEvent(new Event("portfolio:lenis-scroll")));
    }

    function onAnchorClick(event: MouseEvent) {
      if (!lenis || event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
          event.detail === 0) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self") ||
          link.classList.contains("skip-link")) return;
      const url = new URL(link.href, window.location.href);
      const current = window.location;
      if (url.origin !== current.origin || url.pathname !== current.pathname ||
          url.search !== current.search || !url.hash) return;
      let id: string;
      try { id = decodeURIComponent(url.hash.slice(1)); } catch { return; }
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      if (url.hash !== current.hash) window.history.pushState(null, "", url.hash);
      lenis.scrollTo(id === "top" ? 0 : target, { lerp: 0.085 });
    }

    function stopInertia() {
      // A native history traversal must be allowed to restore its own position.
      lenis?.scrollTo(window.scrollY, { immediate: true });
    }

    configure();
    reduced.addEventListener("change", configure);
    finePointer.addEventListener("change", configure);
    document.addEventListener("click", onAnchorClick);
    window.addEventListener("popstate", stopInertia);
    return () => {
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("popstate", stopInertia);
      reduced.removeEventListener("change", configure);
      finePointer.removeEventListener("change", configure);
      lenis?.destroy();
    };
  }, []);

  return null;
}
