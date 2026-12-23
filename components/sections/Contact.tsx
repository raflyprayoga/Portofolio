"use client";

import { siGithub, siInstagram } from "simple-icons";
import { useState, type FormEvent } from "react";

const email = "raflyzadam43@gmail.com";
type SocialIcon = "github" | "linkedin" | "glints" | "instagram";

// Isi URL profil untuk mengaktifkan setiap tautan.
const socialLinks: { label: string; url: string; icon: SocialIcon }[] = [
  { label: "GitHub 1", url: "https://github.com/raflyprayoga", icon: "github" },
  { label: "GitHub 2", url: "https://github.com/rflypryg", icon: "github" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/rafly-prayoga-245122444/", icon: "linkedin" },
  { label: "Glints", url: "https://glints.com/id/profile/rafly-prayoga", icon: "glints" },
  { label: "Instagram", url: "https://www.instagram.com/_rflyoga?utm_source=ig_web_button_share_sheet&cnvx=ZDNlZDc0MzIxNw==", icon: "instagram" },
];

function AccountIcon({ icon }: { icon: SocialIcon }) {
  return (
    <span className={`contact-account-icon icon-${icon}`} aria-hidden="true">
      {icon === "github" && <svg viewBox="0 0 24 24" fill="currentColor"><path d={siGithub.path} /></svg>}
      {icon === "instagram" && <svg viewBox="0 0 24 24" fill="currentColor"><path d={siInstagram.path} /></svg>}
      {icon === "linkedin" && <span className="linkedin-mark">in</span>}
      {icon === "glints" && <span className="glints-mark">G</span>}
    </span>
  );
}

export default function ContactSection() {
  const [notice, setNotice] = useState("");

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !from || !message) return;
    const subject = encodeURIComponent(`Pesan dari ${name}`);
    const body = encodeURIComponent(`Dari: ${name}\nEmail: ${from}\n\n${message}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setNotice("Draf disiapkan di aplikasi email. Periksa lalu kirim dari aplikasi tersebut.");
  }

  return (
    <section className="contact-section section-wrap contact-panel" id="contact">
      <div className="contact-panel-content">
        <div className="contact-panel-heading">
          <h2>Punya ide?<br /><span>Mari ngobrol.</span></h2>
          <p>Terhubung lewat media sosial atau kirim pesan langsung melalui email.</p>
        </div>
        <div className="contact-layout">
          <div className="contact-social-column">
            <h3>Akun saya</h3>
            <div className="contact-social-grid">
          {socialLinks.map(({ label, url, icon }) => {
            const content = <><AccountIcon icon={icon} /><strong>{label}</strong></>;
            return url.trim() ? (
              <a className="contact-social-card" href={url} key={label} target="_blank" rel="noopener noreferrer">
                {content}<span className="contact-social-status" aria-hidden="true">↗</span>
              </a>
            ) : (
              <div className="contact-social-card is-unavailable" key={label} aria-disabled="true">
                {content}<span className="contact-social-status">Belum diisi</span>
              </div>
            );
          })}
            </div>
          </div>
          <div className="contact-form-column">
            <div className="contact-email-card">
          <div><span>Email</span><a href={`mailto:${email}`}>{email}</a></div>
            </div>
            <form className="contact-message-form" onSubmit={prepareEmail}>
          <h3>Kirim pesan</h3>
          <div className="contact-form-row">
            <label>Nama pengirim<input name="name" autoComplete="name" required placeholder="Nama kamu" /></label>
            <label>Email pengirim<input name="email" type="email" autoComplete="email" required placeholder="email@contoh.com" /></label>
          </div>
          <label>Pesan<textarea name="message" rows={5} required placeholder="Tulis pesan kamu..." /></label>
          <button className="contact-message-button" type="submit">Kirim lewat email ↗</button>
          {notice && <p role="status" className="contact-form-notice">{notice}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
