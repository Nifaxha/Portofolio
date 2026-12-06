import React from "react";
import { Link } from "react-router-dom";

export default function HomeProjects({ projects = [], onSelectProject }) {
  const featured = projects.slice(0, 3);

  if (featured.length === 0) return null;

  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20"
    >
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-2">
            Selected Work
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            Proyek <span className="text-amber-400">Unggulan</span>
          </h2>
        </div>

        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors"
        >
          <span>Lihat Semua ({projects.length} Proyek)</span>
          <span>→</span>
        </Link>
      </div>

      {/* Grid 3 Kolom */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {featured.map((project, idx) => (
          <article
            key={project.id || idx}
            onClick={() => onSelectProject && onSelectProject(project)}
            className="group rounded-2xl overflow-hidden bg-neutral-900/85 border border-amber-500/20 hover:border-amber-400/60 shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col cursor-pointer"
          >
            {/* Thumbnail */}
            <div className="relative aspect-video overflow-hidden bg-neutral-950">
              <img
                src={
                  project.gambar ||
                  project.image ||
                  "/assets/projects/ngotok.png"
                }
                alt={project.judul || project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-neutral-950/85 backdrop-blur-sm border border-amber-400/30 text-[11px] font-semibold text-amber-300">
                {project.kategori || "Project"}
              </div>
              {project.tahun && (
                <div className="absolute top-3 right-3 px-2 py-1 rounded-md bg-neutral-950/80 text-[11px] font-mono text-neutral-300">
                  {project.tahun}
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-5 sm:p-6 flex-grow flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                  {project.judul || project.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 line-clamp-2 leading-relaxed">
                  {project.ringkasan || project.deskripsi?.[0] || ""}
                </p>
              </div>

              {/* Tech Stack Tags */}
              <div className="pt-2 flex flex-wrap gap-1.5">
                {(project.teknologi || project.tech || [])
                  .slice(0, 4)
                  .map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/20 text-[11px] font-medium text-amber-200"
                    >
                      {tech}
                    </span>
                  ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
