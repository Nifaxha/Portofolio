import React, { useState, useRef } from "react";
import Header from "../Components/Header";
import { portofolioData } from "../data/portofolioData";

function AssetActionButton({ href, normalSrc, hoverSrc, label }) {
  const [isHovered, setIsHovered] = useState(false);

  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="inline-block transition-transform duration-200 hover:scale-105 active:scale-95"
      aria-label={label}
    >
      <img
        src={isHovered ? hoverSrc : normalSrc}
        alt={label}
        className="h-10 sm:h-12 w-auto object-contain"
      />
    </a>
  );
}

export default function ProjectsPage({ portofolio, portfolio }) {
  const sourceData = portofolio || portfolio || portofolioData;
  const projects = sourceData?.projects || [];
  const profile = sourceData?.profile || {};

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [imagePreviewOpen, setImagePreviewOpen] = useState(false);

  const detailCardRef = useRef(null);

  const categories = [
    "Semua",
    ...new Set(projects.map((p) => p.kategori).filter(Boolean)),
  ];

  const filteredProjects =
    activeFilter === "Semua"
      ? projects
      : projects.filter((p) => p.kategori === activeFilter);

  const safeIndex = selectedIndex < filteredProjects.length ? selectedIndex : 0;
  const activeProject = filteredProjects[safeIndex] || null;

  const handleFilterChange = (category) => {
    setActiveFilter(category);
    setSelectedIndex(0);
  };

  const handleSelectProject = (index) => {
    setSelectedIndex(index);

    if (window.innerWidth < 1024 && detailCardRef.current) {
      setTimeout(() => {
        detailCardRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }, 60);
    }
  };

  // Pemetaan persis sesuai field di portofolioData.js
  const isItchDemo = activeProject?.demo?.toLowerCase().includes("itch.io");
  const itchLink = isItchDemo ? activeProject.demo : null;
  const liveDemoLink =
    !isItchDemo && activeProject?.demo ? activeProject.demo : null;
  const repoLink = activeProject?.repo || null;

  return (
    <div
      className="min-h-screen w-full bg-neutral-950 bg-cover bg-center bg-no-repeat bg-scroll md:bg-fixed text-neutral-100 font-sans relative selection:bg-amber-500 selection:text-neutral-950"
      style={{ backgroundImage: "url('/assets/projects-bg.png')" }}
    >
      <div className="fixed inset-0 bg-gradient-to-b from-neutral-950/80 via-neutral-950/70 to-neutral-950/90 pointer-events-none z-0" />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />

        <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-16 sm:pt-12 sm:pb-24">
          {/* Header Halaman */}
          <div className="mb-8 sm:mb-10">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-amber-400 mb-3">
              2025 — 2026 / SELECTED WORK
            </p>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white flex flex-wrap items-center gap-2.5 sm:gap-3.5">
              <span>SELECTED</span>
              <span className="px-3.5 py-1 sm:px-5 sm:py-1.5 rounded-xl bg-amber-400 text-neutral-950 shadow-lg shadow-amber-500/20">
                PROJECTS.
              </span>
            </h1>
          </div>

          {/* Grid Utama: Navigasi Proyek Kiri (Scrollable) + Detail Kanan */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Panel Kiri: Filter Kategori & Daftar Proyek dengan Fitur Scroll */}
            <aside className="lg:col-span-4 rounded-2xl bg-neutral-900/90 backdrop-blur-md border border-amber-500/20 p-4 sm:p-5 shadow-2xl flex flex-col">
              {/* Filter Kategori (Horizontal Scroll jika kategori bertambah banyak) */}
              <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-3 mb-3 border-b border-white/10">
                {categories.map((cat) => {
                  const isActive = activeFilter === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => handleFilterChange(cat)}
                      className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? "bg-amber-400 text-neutral-950 shadow-md shadow-amber-500/25"
                          : "bg-neutral-800/90 text-neutral-300 hover:bg-neutral-700 hover:text-white"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Info Jumlah Proyek & Petunjuk Scroll */}
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-neutral-400 mb-3 px-1">
                <span>PROJECT LIST ({filteredProjects.length})</span>
                {filteredProjects.length > 4 && (
                  <span className="text-amber-400/80 text-[10px]">
                    Scroll ↕
                  </span>
                )}
              </div>

              {/* Container Daftar Proyek dengan Vertical Scroll */}
              {filteredProjects.length === 0 ? (
                <div className="py-8 text-center text-sm text-neutral-400">
                  Belum ada proyek pada kategori ini.
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[320px] sm:max-h-[380px] lg:max-h-[480px] overflow-y-auto custom-scrollbar pr-1.5">
                  {filteredProjects.map((item, idx) => {
                    const isSelected = idx === safeIndex;
                    const numberLabel = String(idx + 1).padStart(2, "0");

                    return (
                      <button
                        key={item.judul || idx}
                        onClick={() => handleSelectProject(idx)}
                        className={`w-full text-left p-3.5 sm:p-4 rounded-xl transition-all duration-200 border cursor-pointer ${
                          isSelected
                            ? "bg-amber-400 border-amber-300 text-neutral-950 shadow-lg shadow-amber-500/20"
                            : "bg-neutral-950/70 border-white/5 hover:border-amber-400/40 hover:bg-neutral-900 text-neutral-200"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider mb-1">
                          <span
                            className={
                              isSelected
                                ? "text-neutral-900 font-bold"
                                : "text-amber-400"
                            }
                          >
                            {numberLabel} / {item.kategori}
                          </span>
                          <span
                            className={
                              isSelected
                                ? "text-neutral-900"
                                : "text-neutral-500"
                            }
                          >
                            {item.tahun}
                          </span>
                        </div>
                        <p
                          className={`text-sm sm:text-base font-bold truncate ${
                            isSelected ? "text-neutral-950" : "text-white"
                          }`}
                        >
                          {item.judul}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}
            </aside>

            {/* Panel Kanan: Detail Proyek Terpilih */}
            <section
              ref={detailCardRef}
              className="lg:col-span-8 rounded-2xl bg-neutral-900/90 backdrop-blur-md border border-amber-500/20 p-5 sm:p-8 shadow-2xl"
            >
              {!activeProject ? (
                <div className="py-16 text-center text-neutral-400">
                  Pilih proyek dari daftar untuk melihat detail.
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Top Bar: Role & Counter */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-amber-400 text-neutral-950 text-xs font-extrabold uppercase tracking-wider">
                        {activeProject.peran}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-neutral-800 border border-white/10 text-neutral-300 text-xs font-medium">
                        {activeProject.kategori}
                      </span>
                    </div>

                    <span className="font-mono text-xs sm:text-sm text-neutral-400">
                      {String(safeIndex + 1).padStart(2, "0")} /{" "}
                      {String(filteredProjects.length).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Konten Utama Detail */}
                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                    {/* Kolom Info Teks */}
                    <div className="xl:col-span-7 space-y-5">
                      <div>
                        <p className="text-xs font-mono text-amber-400 mb-1">
                          {activeProject.tahun} / {activeProject.kategori}
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-tight">
                          {activeProject.judul}
                        </h2>
                        {activeProject.ringkas && (
                          <p className="mt-2 text-sm sm:text-base font-medium text-amber-200/90 leading-relaxed">
                            {activeProject.ringkas}
                          </p>
                        )}
                      </div>

                      {/* Teknologi & Stack */}
                      {activeProject.teknologi?.length > 0 && (
                        <div className="space-y-2">
                          <p className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                            TEKNOLOGI & STACK
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {activeProject.teknologi.map((tech, tIdx) => (
                              <span
                                key={tIdx}
                                className="px-3 py-1 rounded-lg bg-neutral-950 border border-amber-500/25 text-xs font-semibold text-amber-200"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Deskripsi Paragraf */}
                      {activeProject.deskripsi && (
                        <div className="space-y-2">
                          <p className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                            TENTANG PROYEK
                          </p>
                          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                            {activeProject.deskripsi}
                          </p>
                        </div>
                      )}

                      {/* Highlights (Bullet Points) */}
                      {activeProject.highlights?.length > 0 && (
                        <div className="space-y-2">
                          <p className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                            HIGHLIGHT & FITUR UTAMA
                          </p>
                          <ul className="space-y-2 text-xs sm:text-sm text-neutral-300 leading-relaxed list-disc pl-4 marker:text-amber-400">
                            {activeProject.highlights.map((point, hIdx) => (
                              <li key={hIdx}>{point}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* Kolom Mockup Preview Gambar */}
                    <div className="xl:col-span-5">
                      <div
                        onClick={() => setImagePreviewOpen(true)}
                        title="Klik untuk memperbesar gambar"
                        className="group rounded-xl overflow-hidden border border-white/15 bg-neutral-950 shadow-xl cursor-zoom-in"
                      >
                        <div className="px-3 py-2 bg-neutral-900 border-b border-white/10 flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                          </div>
                          <span className="text-[10px] font-mono text-neutral-400 truncate max-w-[160px]">
                            {activeProject.judul
                              .toLowerCase()
                              .replace(/\s+/g, "-")}
                            .app
                          </span>
                        </div>

                        <div className="relative aspect-video overflow-hidden bg-neutral-950">
                          <img
                            src={activeProject.gambar}
                            alt={activeProject.judul}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-neutral-950/0 group-hover:bg-neutral-950/30 transition-colors flex items-center justify-center">
                            <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1 rounded-full bg-neutral-950/85 text-amber-300 text-xs font-semibold border border-amber-400/40">
                              Perbesar Pratinjau
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons (Otomatis dari field demo & repo) */}
                  {(itchLink || liveDemoLink || repoLink) && (
                    <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3 sm:gap-4">
                      <AssetActionButton
                        href={itchLink}
                        normalSrc="/assets/Btn-Normal-Itch.io.png"
                        hoverSrc="/assets/Btn-Hover-Itch.io.png"
                        label="Mainkan di Itch.io"
                      />
                      <AssetActionButton
                        href={liveDemoLink}
                        normalSrc="/assets/Btn-Normal-LiveDemo.png"
                        hoverSrc="/assets/Btn-Hover-LiveDemo.png"
                        label="Buka Live Demo"
                      />
                      <AssetActionButton
                        href={repoLink}
                        normalSrc="/assets/Btn-Normal-Github.png"
                        hoverSrc="/assets/Btn-Hover-Github.png"
                        label="Lihat Repository GitHub"
                      />
                    </div>
                  )}
                </div>
              )}
            </section>
          </div>
        </main>

        <footer className="border-t border-amber-500/15 bg-neutral-950/80 backdrop-blur-md py-6 px-4 text-center text-xs sm:text-sm text-neutral-400">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="text-amber-400 font-semibold">
              {profile.nama || "Dwi Haris Riza Darmawan"}
            </span>
            . Built with React, Tailwind CSS & Vite.
          </p>
        </footer>
      </div>

      {/* Modal Lightbox Preview */}
      {imagePreviewOpen && activeProject && (
        <div
          onClick={() => setImagePreviewOpen(false)}
          className="fixed inset-0 z-50 bg-neutral-950/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden border border-amber-400/40 bg-neutral-900 shadow-2xl"
          >
            <div className="px-4 py-3 bg-neutral-950 border-b border-white/10 flex items-center justify-between">
              <p className="text-sm font-bold text-white">
                {activeProject.judul}
              </p>
              <button
                onClick={() => setImagePreviewOpen(false)}
                className="px-3 py-1 rounded-lg bg-neutral-800 hover:bg-amber-400 hover:text-neutral-950 text-xs font-semibold text-neutral-200 transition-colors cursor-pointer"
              >
                Tutup ✕
              </button>
            </div>
            <img
              src={activeProject.gambar}
              alt={activeProject.judul}
              className="w-full max-h-[80vh] object-contain bg-neutral-950"
            />
          </div>
        </div>
      )}
    </div>
  );
}
