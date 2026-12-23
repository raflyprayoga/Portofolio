"use client";

import { useEffect, useState, type MouseEvent } from "react";
import ThemeToggle from "./ThemeToggle";

const navigation = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Tech Stack", href: "#skill", id: "skill" },
  { label: "Project", href: "#project", id: "project" },
  { label: "Contact", href: "#contact", id: "contact" },
];

function goToHome(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (window.location.hash !== "#home") window.history.pushState(null, "", "#home");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
}

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    const initialTarget = document.getElementById(window.location.hash.slice(1));
    if (window.location.hash === "#home") window.scrollTo({ top: 0, behavior: "instant" });
    else if (initialTarget) initialTarget.scrollIntoView({ behavior: "instant", block: "start" });
    else window.scrollTo(0, 0);

    const updateNavigation = () => {
      setIsScrolled((scrolled) => window.scrollY > (scrolled ? 16 : 48));
      const marker = window.scrollY + window.innerHeight * 0.35;
      let currentSection = "home";

      for (const item of navigation) {
        const section = document.getElementById(item.id);
        if (section && section.offsetTop <= marker) currentSection = item.id;
      }

      setActiveSection(currentSection);
    };

    updateNavigation();
    window.addEventListener("scroll", updateNavigation, { passive: true });
    window.addEventListener("resize", updateNavigation);
    return () => {
      window.removeEventListener("scroll", updateNavigation);
      window.removeEventListener("resize", updateNavigation);
    };
  }, []);

  return (
    <header className={`site-header${isScrolled ? " is-scrolled" : ""}`}>
      <a className="brand" href="#home" onClick={goToHome} aria-label="Rafly, kembali ke Home">rafly<span>.</span></a>
      <nav className="navigation" aria-label="Navigasi utama">
        {navigation.map((item) => (
          <a
            className={`nav-link${activeSection === item.id ? " is-active" : ""}`}
            href={item.href}
            key={item.label}
            onClick={(event) => {
              if (item.id === "home") {
                goToHome(event);
                return;
              }
              if (!["about", "skill"].includes(item.id) || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              const target = document.getElementById(item.id);
              if (!target) return;
              event.preventDefault();
              if (window.location.hash !== item.href) window.history.pushState(null, "", item.href);
              const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
              target.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth", block: "start" });
            }}
            aria-current={activeSection === item.id ? "location" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <ThemeToggle />
        <a className="nav-cta" href="#contact">Let&apos;s talk <span aria-hidden="true">↗</span></a>
      </div>
    </header>
  );
}
