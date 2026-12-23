"use client";

import { useLayoutEffect } from "react";

const targets = [
  "#about .about-content-card",
  "#skill .skill-section-title",
  "#skill .skill-card",
  "#project > h2",
  "#project .project-gallery",
  "#achievements > h2",
  "#achievements .achievement-card",
  "#contact .contact-panel-heading",
  "#contact .contact-social-column",
  "#contact .contact-form-column",
];

export default function SectionReveal() {
  useLayoutEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const elements = Array.from(document.querySelectorAll<HTMLElement>(targets.join(",")));
    if (motion.matches || ! ("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        element.dataset.scrollReveal = "shown";
        observer.unobserve(element);
      }
    }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });

    elements.forEach((element, index) => {
      if (element.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      element.style.setProperty("--reveal-delay", `${(index % 4) * 65}ms`);
      element.dataset.scrollReveal = "pending";
      observer.observe(element);
    });

    function showAll() {
      if (!motion.matches) return;
      observer.disconnect();
      elements.forEach((element) => { delete element.dataset.scrollReveal; });
    }
    motion.addEventListener("change", showAll);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", showAll);
      elements.forEach((element) => {
        delete element.dataset.scrollReveal;
        element.style.removeProperty("--reveal-delay");
      });
    };
  }, []);

  return null;
}
