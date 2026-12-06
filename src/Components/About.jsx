import React, { useState } from "react";

export default function About({ profile }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const paragraphs = Array.isArray(profile.tentang)
    ? profile.tentang
    : [profile.tentang || ""];

  const keahlian = profile.keahlian || [];

  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Kartu Kiri: Tentang Saya (Warm Parchment Aesthetic) */}
        <div className="lg:col-span-6 rounded-[24px] sm:rounded-[32px] bg-[#F5E7B9] text-[#2C1B0B] border-[8px] sm:border-[12px] border-[#BE7D42] p-6 sm:p-9 shadow-2xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="inline-block px-3 py-1 rounded-full bg-[#472F15] text-[#F5E7B9] text-xs font-bold uppercase tracking-wider">
              Tentang Saya
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#3A230D]">
              Membangun Pengalaman Interaktif dari Kode & Desain
            </h2>

            <div className="space-y-3.5 text-sm sm:text-base leading-relaxed text-[#3E2712]">
              {(isExpanded ? paragraphs : paragraphs.slice(0, 2)).map(
                (text, idx) => (
                  <p key={idx}>{text}</p>
                ),
              )}
            </div>
          </div>

          {paragraphs.length > 2 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-6 self-start px-4 py-2 rounded-xl bg-[#472F15] hover:bg-[#5E3E1C] text-[#F5E7B9] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              {isExpanded ? "Tampilkan Lebih Sedikit ↑" : "Baca Selengkapnya ↓"}
            </button>
          )}
        </div>

        {/* Kartu Kanan: Tech Stack & Tools */}
        <div className="lg:col-span-6 rounded-[24px] sm:rounded-[32px] bg-neutral-900/90 border border-amber-500/25 p-6 sm:p-9 shadow-2xl flex flex-col justify-between space-y-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-1">
              Arsenal & Tools
            </p>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Tech Stack
            </h3>
          </div>

          <div className="space-y-5">
            {keahlian.map((group, idx) => (
              <div key={idx} className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  {group.grup}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {(group.daftar || []).map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl bg-neutral-950/90 border border-amber-500/20 hover:border-amber-400/60 transition-colors"
                    >
                      <img
                        src={`/assets/skills/${encodeURIComponent(skill)}.png`}
                        alt={skill}
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                        className="w-5 h-5 object-contain"
                      />
                      <span className="text-xs sm:text-sm font-medium text-neutral-200">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
