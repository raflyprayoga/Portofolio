"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";

export default function PortraitTransition() {
  const portraitRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const portrait = portraitRef.current;
    const page = portrait?.closest(".portfolio-page");
    const home = document.getElementById("home-portrait-anchor");
    const about = document.getElementById("about-portrait-anchor");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!portrait || !page || !home || !about) return;

    let frame = 0;

    function updatePortrait() {
      frame = 0;
      if (!portrait || !page || !home || !about) return;

      if (reducedMotion.matches) {
        page.classList.remove("portrait-motion-ready", "portrait-in-transit", "portrait-at-about");
        portrait.style.visibility = "hidden";
        return;
      }

      const pageRect = page.getBoundingClientRect();
      const homeRect = home.getBoundingClientRect();
      const aboutRect = about.getBoundingClientRect();
      const start = Math.max(0, homeRect.top + window.scrollY - window.innerHeight * 0.15);
      const aboutSection = about.closest("section");
      const sectionTop = aboutSection?.getBoundingClientRect().top ?? aboutRect.top;
      const rootPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const sectionMargin = aboutSection ? parseFloat(getComputedStyle(aboutSection).scrollMarginTop) || 0 : 0;
      const end = Math.max(start + 1, sectionTop + window.scrollY - rootPadding - sectionMargin);
      const progress = Math.min(1, Math.max(0, (window.scrollY - start) / (end - start)));
      const mix = (from: number, to: number) => from + (to - from) * progress;

      portrait.style.left = `${mix(homeRect.left, aboutRect.left) - pageRect.left}px`;
      portrait.style.top = `${mix(homeRect.top, aboutRect.top) - pageRect.top}px`;
      portrait.style.width = `${mix(homeRect.width, aboutRect.width)}px`;
      portrait.style.height = `${mix(homeRect.height, aboutRect.height)}px`;
      page.classList.toggle("portrait-in-transit", progress > 0);
      page.classList.toggle("portrait-at-about", progress >= 1);
      portrait.style.visibility = progress > 0 && progress < 1 ? "visible" : "hidden";
      page.classList.add("portrait-motion-ready");
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updatePortrait);
    }

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(home);
    resizeObserver.observe(about);
    resizeObserver.observe(page);
    updatePortrait();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    reducedMotion.addEventListener("change", scheduleUpdate);

    return () => {
      resizeObserver.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
      page.classList.remove("portrait-motion-ready", "portrait-in-transit", "portrait-at-about");
    };
  }, []);

  return (
    <div className="moving-portrait" ref={portraitRef}>
      <div className="portrait-entrance">
        <Image src="/rafly-home-portrait-latest.png" alt="Foto Rafly Prayoga" fill unoptimized />
      </div>
    </div>
  );
}
