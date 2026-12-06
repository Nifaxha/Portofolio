import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionNav = (sectionId) => {
    setMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-amber-500/20 bg-neutral-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand / Logo HR */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-3 group"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 p-[1.5px] shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full rounded-[10px] bg-neutral-950 flex items-center justify-center font-extrabold text-sm sm:text-base tracking-tighter text-amber-400">
              HR
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-base sm:text-lg tracking-tight text-white leading-none">
              Haris<span className="text-amber-400">.dev</span>
            </span>
            <span className="text-[10px] uppercase tracking-widest text-neutral-400 mt-0.5">
              Portfolio
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <button
            onClick={() => handleSectionNav("hero")}
            className="text-neutral-300 hover:text-amber-400 transition-colors cursor-pointer"
          >
            Home
          </button>
          <Link
            to="/projects"
            className={`transition-colors ${
              location.pathname === "/projects"
                ? "text-amber-400 font-semibold"
                : "text-neutral-300 hover:text-amber-400"
            }`}
          >
            Proyek
          </Link>
          <button
            onClick={() => handleSectionNav("about")}
            className="text-neutral-300 hover:text-amber-400 transition-colors cursor-pointer"
          >
            Tentang
          </button>
          <button
            onClick={() => handleSectionNav("contact")}
            className="px-4 py-2 rounded-lg bg-amber-500/15 border border-amber-400/40 text-amber-300 hover:bg-amber-500 hover:text-neutral-950 font-semibold transition-all cursor-pointer"
          >
            Kontak
          </button>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
          className="md:hidden p-2 rounded-lg border border-amber-500/30 text-amber-400 hover:bg-amber-500/10"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-amber-500/20 bg-neutral-950/95 backdrop-blur-lg px-4 py-4 flex flex-col gap-3">
          <button
            onClick={() => handleSectionNav("hero")}
            className="text-left py-2 px-3 rounded-lg text-neutral-200 hover:bg-amber-500/10 hover:text-amber-400"
          >
            Home
          </button>
          <Link
            to="/projects"
            onClick={() => setMenuOpen(false)}
            className="py-2 px-3 rounded-lg text-neutral-200 hover:bg-amber-500/10 hover:text-amber-400"
          >
            Proyek
          </Link>
          <button
            onClick={() => handleSectionNav("about")}
            className="text-left py-2 px-3 rounded-lg text-neutral-200 hover:bg-amber-500/10 hover:text-amber-400"
          >
            Tentang
          </button>
          <button
            onClick={() => handleSectionNav("contact")}
            className="text-left py-2 px-3 rounded-lg bg-amber-500 text-neutral-950 font-semibold"
          >
            Kontak
          </button>
        </div>
      )}
    </header>
  );
}
