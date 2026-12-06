import React, { useState } from "react";
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import HomeProjects from "./Components/HomeProjects";
import About from "./Components/About";
import Contact from "./Components/Contact";
import ProjectDialog from "./Components/ProjectDialog";

export default function MainApp({ portfolio }) {
  const [selectedProject, setSelectedProject] = useState(null);

  const profile = portfolio?.profile || {};
  const projects = portfolio?.projects || [];

  return (
    <div
      className="min-h-screen w-full bg-neutral-950 bg-cover bg-center bg-no-repeat bg-scroll md:bg-fixed text-neutral-100 font-sans relative selection:bg-amber-500 selection:text-neutral-950"
      style={{ backgroundImage: "url('/assets/home-bg.png')" }}
    >
      {/* Overlay gelap tipis agar teks selalu kontras & mudah dibaca */}
      <div className="fixed inset-0 bg-gradient-to-b from-neutral-950/75 via-neutral-950/65 to-neutral-950/85 pointer-events-none z-0" />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />

        <main className="flex-grow">
          <Hero profile={profile} />

          <HomeProjects
            projects={projects}
            onSelectProject={(project) => setSelectedProject(project)}
          />

          <About profile={profile} />

          <Contact profile={profile} />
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

      {/* Modal Detail Proyek saat kartu di Home diklik */}
      {selectedProject && (
        <ProjectDialog
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
