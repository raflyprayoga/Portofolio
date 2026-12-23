import Image from "next/image";

export default function HomeSection() {
  return (
    <section className="hero" id="home">
      <div className="hero-layout">
        <div className="hero-intro">
          <h1>I’m<br />Rafly.</h1>
          <div className="hero-intro-actions">
            <a className="hero-discuss" href="#contact">Let&apos;s discuss</a>
            <a className="hero-cv" href="/cv-rafly-prayoga.pdf" download="CV-Rafly-Prayoga.pdf">
              <span>Download CV</span>
            </a>
          </div>
        </div>

        <div className="hero-watermark" aria-hidden="true">
          <div className="watermark-track">
            <span>Full Stack Developer</span>
            <span>Full Stack Developer</span>
          </div>
        </div>
        <div className="hero-portrait" id="home-portrait-anchor">
          <Image src="/rafly.png" alt="Foto Rafly Prayoga" fill unoptimized />
        </div>

        <p className="hero-description">
          Halo, saya Rafly Prayoga. Saya membangun pengalaman digital yang sederhana, berguna, dan berkesan.
        </p>

        <div className="hero-info">
          <h2>Explore my work</h2>
          <div className="hero-quick-links">
            <a href="#about">About</a>
            <a href="#skill">Skills</a>
            <a href="#project">Projects</a>
          </div>
          <p>Saya menggabungkan desain dan pengembangan untuk membuat produk web yang mudah digunakan.</p>
        </div>

        <p className="hero-role">Full Stack<br />Developer</p>
      </div>
    </section>
  );
}
