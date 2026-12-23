import Image from "next/image";

const achievements = [
  {
    type: "Sertifikat",
    title: "CS302: Software Engineering",
    detail: "Saylor University · 8 Desember 2026",
    image: "/achievements/saylor-certificate.png",
    href: "/achievements/saylor-software-engineering.pdf",
    action: "Lihat sertifikat",
  },
  {
    type: "Publikasi JIKSI",
    title: "Sistem Informasi Manajemen Stok dan Kedaluwarsa Berbasis Web untuk UMKM",
    detail: "Jurnal Ilmu Komputer dan Sistem Informasi · Vol. 14 No. 2 (2026)",
    image: "/achievements/jiksi-publication.png",
    href: "https://doi.org/10.24912/jiksi.v14i2.38685",
    action: "Baca publikasi",
  },
];

export default function AchievementsSection() {
  return (
    <section className="achievements-section section-wrap" id="achievements">
      <h2>Sertifikat &amp; <span>Publikasi</span></h2>
      <div className="achievement-grid">
        {achievements.map((item) => (
          <article className="achievement-card" key={item.title}>
            <div className="achievement-image">
              <Image src={item.image} alt={`Pratinjau ${item.title}`} fill quality={90} sizes="(max-width: 760px) 90vw, 45vw" />
            </div>
            <div className="achievement-info">
              <span>{item.type}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              <a href={item.href} target="_blank" rel="noopener noreferrer">{item.action} ↗</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
