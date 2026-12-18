"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Elements that fade/slide in when scrolled into view. Children of a group are staggered. */
const SINGLE = [".section-head", ".blueprint", ".contact-banner", ".board", ".filters", ".filter-status"];
const GROUPS = [".pillar-grid", ".stack-grid", ".timeline", ".blueprint-flow", ".blueprint-detail", ".blueprint-readout"];

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>(SINGLE.join(",")).forEach((el) => targets.push(el));
    document.querySelectorAll<HTMLElement>(GROUPS.join(",")).forEach((group) => {
      Array.from(group.children).forEach((child, i) => {
        const el = child as HTMLElement;
        el.style.setProperty("--reveal-delay", `${Math.min(i, 8) * 90}ms`);
        targets.push(el);
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    for (const el of targets) {
      // Already on screen at load: show immediately, no hidden flash.
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        el.classList.add("reveal", "is-visible");
      } else {
        el.classList.add("reveal");
        observer.observe(el);
      }
    }

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
