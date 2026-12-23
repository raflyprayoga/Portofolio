"use client";

import {
  siReact, siNextdotjs, siNodedotjs, siExpress, siPostgresql,
  siMongodb, siSupabase, siGit, siGithub, siVercel, siNetlify,
} from "simple-icons";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";

const logos = [
  siReact, siNextdotjs, siNodedotjs, siExpress, siPostgresql,
  siMongodb, siSupabase, siGit, siGithub, siVercel, siNetlify,
  { title: "Visual Studio Code", hex: "23A8F2", path: "M17.5 2 22 4v16l-4.5 2-9-8-5 4L1 16l6-4-6-4 2.5-2 5 4zM11 12l6 5V7z" },
];

type LogoPosition = { x: number; y: number; delay: number };

function heartPositions(container: HTMLElement): LogoPosition[] {
  const bounds = container.getBoundingClientRect();
  const samples = Array.from({ length: 721 }, (_, index) => {
    const t = Math.PI + index / 720 * Math.PI * 2;
    return {
      x: 16 * Math.sin(t) ** 3,
      y: -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)),
    };
  });
  const minY = Math.min(...samples.map((point) => point.y));
  const maxY = Math.max(...samples.map((point) => point.y));
  const points = samples.map(({ x, y }) => ({
    x: 50 + x / 16 * 42,
    y: 10 + (y - minY) / (maxY - minY) * 78,
  }));
  const distances = [0];
  for (let index = 1; index < points.length; index++) {
    distances.push(distances[index - 1] + Math.hypot(
      (points[index].x - points[index - 1].x) * bounds.width,
      (points[index].y - points[index - 1].y) * bounds.height,
    ));
  }
  return logos.map((_, index) => {
    const distance = distances[distances.length - 1] * index / logos.length;
    const nearest = distances.findIndex((value) => value >= distance);
    return { ...points[Math.max(0, nearest)], delay: .2 + index * .12 };
  });
}

export default function PortfolioIntro() {
  const [visible, setVisible] = useState(true);
  const [order, setOrder] = useState(() => logos.map((_, index) => index));
  const [positions, setPositions] = useState<LogoPosition[]>([]);
  const introRef = useRef<HTMLDivElement>(null);

  function finishIntro(animateHome = true) {
    const root = document.documentElement;
    root.classList.add("home-intro-done");
    if (animateHome) root.classList.add("home-enter-ready");
    setVisible(false);
  }

  useLayoutEffect(() => {
    if (!visible) return;
    const previousOverflow = document.body.style.overflow;
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const isRefresh = navigation?.type === "reload";
    const previousRestoration = history.scrollRestoration;
    function returnToStart() {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    if (isRefresh) {
      history.scrollRestoration = "manual";
      if (window.location.hash) {
        history.replaceState(history.state, "", window.location.pathname + window.location.search);
      }
      returnToStart();
      window.addEventListener("pageshow", returnToStart);
    }
    let timer: number | undefined;
    const frame = window.requestAnimationFrame(() => {
      if ((window.location.hash && window.location.hash !== "#home") ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finishIntro(false);
        return;
      }
      const shuffled = logos.map((_, index) => index);
      for (let index = shuffled.length - 1; index > 0; index--) {
        const other = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
      }
      setOrder(shuffled);
      if (introRef.current) {
        setPositions(heartPositions(introRef.current));
      }
      document.body.style.overflow = "hidden";
      timer = window.setTimeout(() => finishIntro(), 3450);
    });
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      if (isRefresh) {
        window.removeEventListener("pageshow", returnToStart);
        history.scrollRestoration = previousRestoration;
      }
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="portfolio-intro" ref={introRef}>
      <div className="intro-logos" aria-hidden="true">
        {positions.map(({ x, y, delay }, slot) => {
          const logoIndex = order[slot];
          const logo = logos[logoIndex];
          const horizontal = Math.abs(x - 50) > Math.abs(y - 50);
          const style = {
            "--intro-x": `${x}%`,
            "--intro-y": `${y}%`,
            "--intro-delay": `${delay}s`,
            "--entry-x": horizontal ? `${x < 50 ? -100 : 100}px` : "0px",
            "--entry-y": horizontal ? "0px" : `${y < 50 ? -100 : 100}px`,
          } as CSSProperties;
          return (
            <span className="intro-logo" style={style} key={slot}>
              <svg viewBox="0 0 24 24" fill={`#${logo.hex}`}><path d={logo.path} /></svg>
            </span>
          );
        })}
      </div>
      <h1 aria-label="My Portfolio">
        <span className="intro-word"><span>My</span></span>{" "}
        <span className="intro-word intro-word-portfolio"><span>Portfolio</span></span>
      </h1>
      <button type="button" className="intro-skip" onClick={() => finishIntro()}>Lewati</button>
    </div>
  );
}
