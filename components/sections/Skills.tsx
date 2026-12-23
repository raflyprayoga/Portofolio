import {
  siReact, siNextdotjs, siNodedotjs, siExpress, siPostgresql,
  siMongodb, siSupabase, siGit, siGithub, siVercel, siNetlify,
} from "simple-icons";

const skillIcons: Record<string, { path: string; hex: string }> = {
  "React.js": siReact, "Next.js": siNextdotjs, "Node.js": siNodedotjs,
  "Express.js": siExpress, PostgreSQL: siPostgresql, MongoDB: siMongodb,
  Supabase: siSupabase, Git: siGit, GitHub: siGithub, Vercel: siVercel,
  Netlify: siNetlify,
};

function SkillIcon({ name }: { name: string }) {
  const icon = skillIcons[name];
  if (icon) {
    const color = ["GitHub", "Vercel", "Express.js"].includes(name)
      ? "currentColor" : `#${icon.hex}`;
    return <svg viewBox="0 0 24 24" fill={color} aria-hidden="true"><path d={icon.path} /></svg>;
  }
  if (name === "Visual Studio Code") {
    return <svg viewBox="0 0 24 24" fill="#23a8f2" aria-hidden="true"><path d="M17.5 2 22 4v16l-4.5 2-9-8-5 4L1 16l6-4-6-4 2.5-2 5 4zM11 12l6 5V7z" /></svg>;
  }
  return null;
}

const skillGroups = [
  { name: "Frontend Development", skills: ["React.js", "Next.js"] },
  { name: "Backend Development", skills: ["Node.js", "Express.js"] },
  { name: "Database & Backend Services", skills: ["PostgreSQL", "MongoDB", "Supabase"] },
  { name: "Version Control", skills: ["Git", "GitHub"] },
  { name: "Development Tools & Deployment", skills: ["Visual Studio Code", "Vercel", "Netlify"] },
];

const descriptions: Record<string, string> = {
  "React.js": "Membangun antarmuka interaktif berbasis komponen.",
  "Next.js": "Mengembangkan aplikasi React dengan routing dan rendering terintegrasi.",
  "Node.js": "Menjalankan JavaScript di server untuk layanan aplikasi.",
  "Express.js": "Menyusun rute dan middleware untuk API web.",
  PostgreSQL: "Mengelola database relasional menggunakan SQL.",
  MongoDB: "Menyimpan dan mengelola data berbentuk dokumen.",
  Supabase: "Menyediakan database PostgreSQL dan layanan backend.",
  Git: "Mencatat perubahan kode dan mengelola versi.",
  GitHub: "Menyimpan repositori dan mendukung kolaborasi kode.",
  "Visual Studio Code": "Menulis dan mengelola kode dengan bantuan ekstensi.",
  Vercel: "Menerbitkan dan mengelola deployment aplikasi web.",
  Netlify: "Menerbitkan situs dan mengotomatiskan deployment.",
};

function SkillMarquee({ skills, reverse = false }: { skills: string[]; reverse?: boolean }) {
  return (
    <div className="skill-marquees" aria-hidden="true">
      <div className="skill-marquee-lane">
        <div className="skill-marquee">
          <div className={`skill-marquee-track${reverse ? " is-reversed" : ""}`}>
            {[0, 1].map((copy) => (
              <div className="skill-marquee-group" key={copy}>
                {(reverse ? [...skills].reverse() : skills).map((skill) => (
                  <span className="skill-marquee-item" key={skill}>
                    <span className="skill-icon-tile"><SkillIcon name={skill} /></span>
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const skills = [...new Set(skillGroups.flatMap((group) => group.skills))];
  return (
    <section className="content-section section-wrap" id="skill">
      <SkillMarquee skills={skills} />
      <h2 className="skill-section-title">My Tech Stack</h2>
      <div className="skill-card-grid">
        {skills.map((skill) => (
          <article className="skill-card" key={skill}>
            <span className="skill-icon-tile"><SkillIcon name={skill} /></span>
            <h3 className="skill-card-name">{skill}</h3>
            <p>{descriptions[skill]}</p>
          </article>
        ))}
      </div>
      <SkillMarquee skills={skills} reverse />
    </section>
  );
}
