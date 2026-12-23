"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const projects = [
  // Isi deployUrl dengan URL deployment masing-masing project.
  { title: "Cinevers", image: "/projects/cinevers.png", category: "Movie Streaming", description: "Antarmuka katalog film dengan spotlight dan daftar trending.", deployUrl: "https://cinevers-two.vercel.app/" },
  { title: "Study Buddy", image: "/projects/study-buddy.png", category: "Study Planner", description: "Tampilan pendamping belajar untuk jadwal, tugas, dan progres.", deployUrl: "https://ai-planner-lime.vercel.app/" },
  { title: "Photobooth", image: "/projects/photobooth.png", category: "Photo Experience", description: "Halaman sesi foto dengan pilihan frame, filter, dan hasil digital.", deployUrl: "https://photo-both-zeta.vercel.app/" },
  { title: "Warung Sembako Abah Andi", image: "/projects/warung-sembako.png", category: "Inventory", description: "Antarmuka sistem manajemen stok dan kedaluwarsa.", deployUrl: "https://kelompok2-manajemen-stok-kedaluwars.vercel.app/login" },
  { title: "Portfolio Rafly — Konsep", image: "/projects/portfolio-concept.png", category: "Portfolio Design", description: "Konsep portofolio dengan tampilan gelap dan foto profil.", deployUrl: "https://raflyprayoga.vercel.app/" },
  { title: "Portfolio Rafly", image: "/projects/portfolio-rafly.png", category: "Portfolio Website", description: "Portofolio dengan gradasi biru dan profil interaktif.", deployUrl: "" },
];

function DemoLink({ url, title }: { url: string; title: string }) {
  if (!url.trim()) return <button className="project-demo-link" type="button" disabled title="Link deploy belum diisi">Live Demo ↗</button>;
  return <a className="project-demo-link" href={url.trim()} target="_blank" rel="noopener noreferrer" aria-label={`Live Demo ${title} (tab baru)`}>Live Demo ↗</a>;
}

export default function ProjectsSection() {
  const [active, setActive] = useState<number | null>(null);
  const [activePanel, setActivePanel] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const gallery = galleryRef.current;
    const panel = gallery?.children[activePanel] as HTMLElement | undefined;
    if (!gallery || !panel || !window.matchMedia("(hover: none), (max-width: 800px)").matches) return;
    gallery.scrollTo({
      left: panel.offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }, [activePanel]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active !== null && !dialog.open) dialog.showModal();
    if (active === null && dialog.open) dialog.close();
  }, [active]);

  function step(direction: number) {
    setActive((current) => current === null ? null : (current + direction + projects.length) % projects.length);
  }

  const selected = active === null ? null : projects[active];

  return (
    <section className="content-section section-wrap projects-section" id="project">
      <h2>Selected <span>Projects.</span></h2>
      <div className="project-gallery" ref={galleryRef}>
        {projects.map((project, index) => (
          <article
            className={`project-preview-card${activePanel === index ? " is-expanded" : ""}`}
            key={project.title}
            onPointerEnter={(event) => { if (event.pointerType !== "touch") setActivePanel(index); }}
          >
            <button
              type="button"
              className="project-preview-button"
              aria-label={`Lihat preview ${project.title}`}
              aria-haspopup="dialog"
              onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setActivePanel(index); }}
              onClick={() => {
                if (activePanel !== index && window.matchMedia("(hover: none), (max-width: 800px)").matches) {
                  setActivePanel(index);
                  return;
                }
                setActive(index);
              }}
            >
              <span className="project-preview-image">
                <Image
                  src={project.image}
                  alt={`Screenshot ${project.title}`}
                  fill
                  quality={90}
                  sizes="(max-width: 675px) 115vw, (max-width: 800px) 800px, (max-width: 1647px) 60vw, 1000px"
                />
              </span>
              <span className="project-preview-info">
                <span className="project-preview-category">{project.category}</span>
                <strong>{project.title}</strong>
                <span>{project.description}</span>
              </span>
            </button>
            <div className="project-card-actions">
              <DemoLink url={project.deployUrl} title={project.title} />
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={dialogRef}
        className="project-dialog"
        aria-label="Preview project"
        onClose={() => setActive(null)}
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}
      >
        {selected && (
          <div className="project-dialog-content">
            <div className="project-dialog-header">
              <h3>{selected.title}</h3>
              <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Tutup preview">×</button>
            </div>
            <div className="project-dialog-image">
              <Image src={selected.image} alt={`Screenshot ${selected.title}`} fill quality={90} sizes="90vw" />
            </div>
            <div className="project-dialog-footer">
              <button type="button" onClick={() => step(-1)}>Sebelumnya</button>
              <span>{(active ?? 0) + 1} / {projects.length}</span>
              <button type="button" onClick={() => step(1)}>Berikutnya</button>
            </div>
            <div className="project-dialog-actions">
              <DemoLink url={selected.deployUrl} title={selected.title} />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
