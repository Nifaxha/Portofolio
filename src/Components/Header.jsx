import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("hero");
  const [indicatorStyle, setIndicatorStyle] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const isClickingNavRef = useRef(false);
  const navContainerRef = useRef(null);
  const tabRefs = useRef({});

  const location = useLocation();
  const navigate = useNavigate();

  // Tentukan tab mana yang aktif berdasarkan rute dan posisi scroll
  useEffect(() => {
    if (location.pathname === "/projects") {
      setActiveTab("projects");
      return;
    }

    const handleScroll = () => {
      if (isClickingNavRef.current) return;

      const scrollPos = window.scrollY + 220;
      const contactEl = document.getElementById("contact");
      const aboutEl = document.getElementById("about");

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (isAtBottom || (contactEl && scrollPos >= contactEl.offsetTop)) {
        setActiveTab("contact");
      } else if (aboutEl && scrollPos >= aboutEl.offsetTop) {
        setActiveTab("about");
      } else {
        setActiveTab("hero");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  // Hitung posisi X & lebar tombol aktif agar indikator meluncur mulus
  const updateIndicator = useCallback(() => {
    const activeEl = tabRefs.current[activeTab];
    if (activeEl) {
      setIndicatorStyle({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        opacity: 1,
      });
    }
  }, [activeTab]);

  useEffect(() => {
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [updateIndicator]);

  const handleSectionNav = (sectionId) => {
    setMenuOpen(false);
    setActiveTab(sectionId);

    isClickingNavRef.current = true;
    setTimeout(() => {
      isClickingNavRef.current = false;
    }, 750);

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: "smooth" });
      }, 180);
    } else {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getTextClass = (tabKey) =>
    `relative z-10 px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-300 cursor-pointer select-none ${
      activeTab === tabKey
        ? "text-amber-300 font-semibold"
        : "text-neutral-300 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-amber-500/20 bg-neutral-950/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand / Logo HR */}
        <Link
          to="/"
          onClick={() => {
            setActiveTab("hero");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-3 group"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 p-[1.5px] shadow-lg shadow-amber-500/20 group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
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

        {/* Desktop Navigation dengan Sliding Indicator */}
        <nav
          ref={navContainerRef}
          className="hidden md:flex items-center gap-1 bg-neutral-900/80 p-1.5 rounded-2xl border border-white/10 relative"
        >
          {/* Pil Indikator yang Meluncur Kiri <-> Kanan */}
          <div
            aria-hidden="true"
            style={{
              transform: `translateX(${indicatorStyle.left}px)`,
              width: `${indicatorStyle.width}px`,
              opacity: indicatorStyle.opacity,
            }}
            className="absolute top-1.5 bottom-1.5 left-0 rounded-xl bg-amber-400/15 border border-amber-400/40 shadow-[0_0_15px_rgba(251,191,36,0.15)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
          >
            {/* Garis cahaya kecil di bagian bawah pil */}
            <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-[2px] rounded-full bg-amber-400" />
          </div>

          <button
            ref={(el) => (tabRefs.current.hero = el)}
            onClick={() => handleSectionNav("hero")}
            className={getTextClass("hero")}
          >
            Home
          </button>

          <Link
            ref={(el) => (tabRefs.current.projects = el)}
            to="/projects"
            onClick={() => setActiveTab("projects")}
            className={getTextClass("projects")}
          >
            Proyek
          </Link>

          <button
            ref={(el) => (tabRefs.current.about = el)}
            onClick={() => handleSectionNav("about")}
            className={getTextClass("about")}
          >
            Tentang
          </button>

          <button
            ref={(el) => (tabRefs.current.contact = el)}
            onClick={() => handleSectionNav("contact")}
            className={getTextClass("contact")}
          >
            Kontak
          </button>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
          className="md:hidden p-2 rounded-lg border border-amber-500/30 text-amber-400 hover:bg-amber-500/10 transition-colors"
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
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-amber-500/20 bg-neutral-950/95 backdrop-blur-lg ${
          menuOpen
            ? "max-h-72 opacity-100 py-4 px-4"
            : "max-h-0 opacity-0 py-0 px-4 border-t-0"
        }`}
      >
        <div className="flex flex-col gap-2">
          <button
            onClick={() => handleSectionNav("hero")}
            className={`text-left py-2.5 px-3.5 rounded-xl transition-colors ${
              activeTab === "hero"
                ? "bg-amber-400/15 text-amber-300 font-semibold"
                : "text-neutral-200 hover:bg-amber-500/10 hover:text-amber-400"
            }`}
          >
            Home
          </button>
          <Link
            to="/projects"
            onClick={() => {
              setActiveTab("projects");
              setMenuOpen(false);
            }}
            className={`py-2.5 px-3.5 rounded-xl transition-colors ${
              activeTab === "projects"
                ? "bg-amber-400/15 text-amber-300 font-semibold"
                : "text-neutral-200 hover:bg-amber-500/10 hover:text-amber-400"
            }`}
          >
            Proyek
          </Link>
          <button
            onClick={() => handleSectionNav("about")}
            className={`text-left py-2.5 px-3.5 rounded-xl transition-colors ${
              activeTab === "about"
                ? "bg-amber-400/15 text-amber-300 font-semibold"
                : "text-neutral-200 hover:bg-amber-500/10 hover:text-amber-400"
            }`}
          >
            Tentang
          </button>
          <button
            onClick={() => handleSectionNav("contact")}
            className={`text-left py-2.5 px-3.5 rounded-xl transition-colors ${
              activeTab === "contact"
                ? "bg-amber-400/15 text-amber-300 font-semibold"
                : "text-neutral-200 hover:bg-amber-500/10 hover:text-amber-400"
            }`}
          >
            Kontak
          </button>
        </div>
      </div>
    </header>
  );
}
