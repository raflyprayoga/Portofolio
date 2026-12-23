
import Image from "next/image";
import InteractivePhotoCard from "../InteractivePhotoCard";

export default function AboutSection() {
  return (
    <section className="content-section section-wrap" id="about">
      <div className="about-aside">
        <InteractivePhotoCard>
          <div className="about-id-label">PORTFOLIO ID</div>
        <div
          className="about-portrait-anchor"
          id="about-portrait-anchor"
        >
          <Image
            src="/rafly.png"
            alt="Foto Rafly Prayoga"
            fill
            unoptimized
          />
        </div>
          <div className="about-id-details">
            <strong>Rafly Prayoga</strong>
            <span>Full Stack Developer</span>
          </div>
        </InteractivePhotoCard>
      </div>

      <div className="section-content about-content-card">
        <h2 className="section-title">Profile</h2>

        <div className="about-description">
          <p>
            Halo, saya <strong>Rafly Prayoga</strong>, mahasiswa
            Teknik Informatika yang memiliki ketertarikan besar
            terhadap dunia teknologi, khususnya Web Development
            dan Software Engineering.
          </p>

          <p>
            Saya senang menggabungkan kreativitas desain dengan
            kemampuan pengembangan untuk menciptakan pengalaman
            digital yang tidak hanya menarik secara visual,
            tetapi juga fungsional, intuitif, dan mudah digunakan.
          </p>

          <p>
            Dengan pengalaman mengembangkan berbagai proyek web
            menggunakan teknologi modern seperti{" "}
            <strong>React, Next.js, dan Node.js</strong>, saya
            terus mengeksplorasi hal-hal baru, mengasah kemampuan,
            dan mengubah ide menjadi solusi digital yang
            bermanfaat.
          </p>
        </div>

        <dl className="about-facts">
          <div>
            <dt>Education</dt>
            <dd>Universitas Tarumanagara (UNTAR)</dd>
          </div>

          <div>
            <dt>Areas of Interest</dt>
            <dd>
              Web Development | Software Engineering | UI/UX Design
            </dd>
          </div>

          <div>
            <dt>Location</dt>
            <dd>Jakarta, Indonesia</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
