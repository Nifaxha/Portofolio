import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function PageTransition({ children }) {
  const location = useLocation();

  useEffect(() => {
    // Pastikan setiap pindah halaman baru selalu dimulai dari posisi paling atas
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <div key={location.pathname} className="relative w-full">
      {/* Garis cahaya halus di bagian paling atas saat transisi halaman */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 overflow-hidden pointer-events-none">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-amber-400 to-orange-500 animate-route-bar" />
      </div>

      {/* Konten halaman dengan animasi fade + slide */}
      <div className="animate-page-enter">{children}</div>
    </div>
  );
}
