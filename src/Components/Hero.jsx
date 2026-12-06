import React from "react";
import { Link } from "react-router-dom";

export default function Hero({ profile }) {
  return (
    <section
      id="hero"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-12 pb-16 sm:pt-20 sm:pb-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Kolom Kiri: Copywriting & CTA */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs sm:text-sm font-medium">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span>{profile.status || "Terbuka untuk magang & kolaborasi"}</span>
            {profile.lokasi && (
              <span className="hidden sm:inline text-neutral-400">
                • {profile.lokasi}
              </span>
            )}
          </div>

          {/* Nama & Peran */}
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              {profile.nama || "Dwi Haris Riza Darmawan"}
            </h1>
            <p className="text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">
              {profile.peran || "Game Developer & Web Developer"}
            </p>
          </div>

          {/* Intro */}
          <p className="text-sm sm:text-base lg:text-lg text-neutral-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            {profile.intro ||
              "Membangun mekanik game interaktif di Unity dan aplikasi web modern yang cepat menggunakan React & Laravel."}
          </p>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 sm:gap-4">
            <Link
              to="/projects"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-neutral-950 font-bold text-sm sm:text-base shadow-lg shadow-amber-500/25 transition-all hover:-translate-y-0.5 text-center"
            >
              Eksplorasi Semua Proyek →
            </Link>
            <button
              onClick={() =>
                document
                  .getElementById("about")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-neutral-900/80 hover:bg-neutral-800 border border-amber-500/30 text-amber-200 font-semibold text-sm sm:text-base transition-all cursor-pointer"
            >
              Tentang & Keahlian
            </button>
          </div>

          {/* Quick Highlights */}
          <div className="pt-4 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 border-t border-white/10">
            <div>
              <p className="text-xl sm:text-2xl font-extrabold text-amber-400">
                Unity
              </p>
              <p className="text-xs text-neutral-400">2D/3D & Multiplayer</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-extrabold text-amber-400">
                React
              </p>
              <p className="text-xs text-neutral-400">Modern Frontend</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-extrabold text-amber-400">
                Laravel
              </p>
              <p className="text-xs text-neutral-400">Full Stack Web</p>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Hero Visual Card */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-64 sm:w-80 lg:w-96 group">
            {/* Ambient Glow */}
            <div className="absolute -inset-2 rounded-[28px] bg-gradient-to-tr from-amber-500/40 via-orange-500/20 to-yellow-300/30 blur-xl opacity-75 group-hover:opacity-100 transition-opacity" />

            {/* Frame Kartu */}
            <div className="relative rounded-[24px] overflow-hidden border-2 border-amber-400/50 bg-neutral-900 shadow-2xl">
              <img
                src="/assets/hero-image.png"
                alt={profile.nama || "Dwi Haris Riza Darmawan"}
                className="w-full aspect-[4/5] object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-transparent p-4 sm:p-5">
                <p className="text-xs font-mono uppercase tracking-wider text-amber-400">
                  Game Tech • Surabaya
                </p>
                <p className="text-sm font-semibold text-white">
                  Unity C# • React • Web Dev
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
