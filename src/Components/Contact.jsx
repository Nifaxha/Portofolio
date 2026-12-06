import React, { useState } from "react";

export default function Contact({ profile }) {
  const [hoveredBtn, setHoveredBtn] = useState(null);

  const kontakList = profile.kontak || [];

  // Pemetaan aset tombol gambar kustom sesuai label kontak
  const getButtonAsset = (label = "", isHover = false) => {
    const lower = label.toLowerCase();
    const state = isHover ? "Hover" : "Normal";
    if (lower.includes("email") || lower.includes("mail")) {
      return `/assets/Btn-${state}-Email.png`;
    }
    if (lower.includes("github")) {
      return `/assets/Btn-${state}-Github.png`;
    }
    if (lower.includes("itch")) {
      return `/assets/Btn-${state}-Itch.io.png`;
    }
    return null;
  };

  return (
    <section
      id="contact"
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-24"
    >
      <div className="rounded-[28px] bg-gradient-to-br from-neutral-900/95 via-neutral-900/90 to-[#2B1B0E]/90 border border-amber-500/30 p-8 sm:p-12 text-center shadow-2xl space-y-6">
        <p className="text-xs font-mono uppercase tracking-widest text-amber-400">
          Mari Terhubung
        </p>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white max-w-xl mx-auto leading-tight">
          Tertarik Berkolaborasi atau Diskusi Proyek?
        </h2>
        <p className="text-sm sm:text-base text-neutral-300 max-w-lg mx-auto">
          Saya terbuka untuk kesempatan magang <br></br>( Game Programmer / Web
          Developer ), proyek freelance, maupun diskusi seputar pengembangan
          game dan web.
        </p>

        {/* Tombol Kontak (Otomatis memakai gambar tombol kustom jika tersedia) */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          {kontakList.map((item, idx) => {
            const label = item.label || item.nama || "Kontak";
            const url = item.url || item.link || "#";
            const imgSrc = getButtonAsset(label, hoveredBtn === idx);

            if (imgSrc) {
              return (
                <a
                  key={idx}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredBtn(idx)}
                  onMouseLeave={() => setHoveredBtn(null)}
                  className="transition-transform hover:scale-105 active:scale-95"
                >
                  <img
                    src={imgSrc}
                    alt={label}
                    className="h-12 sm:h-14 md:h-16 w-auto object-contain"
                  />
                </a>
              );
            }

            return (
              <a
                key={idx}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-sm transition-all"
              >
                {label}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
