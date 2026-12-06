import React from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import MainApp from "./MainApp";
import ProjectsPage from "./Pages/ProjectsPage";
import CanvasCursor from "./Components/CanvasCursor";
import PageTransition from "./Components/PageTransition";
import Header from "./Components/Header";
import { portofolioData } from "./data/portofolioData";

export default function App() {
  return (
    <Router>
      <CanvasCursor />
      {/* Header tetap diam & persisten di semua halaman */}
      <Header />

      {/* Hanya isi halaman di bawah Header yang mengalami transisi */}
      <PageTransition>
        <Routes>
          <Route path="/" element={<MainApp portfolio={portofolioData} />} />
          <Route
            path="/projects"
            element={<ProjectsPage portofolio={portofolioData} />}
          />
          <Route path="*" element={<MainApp portfolio={portofolioData} />} />
        </Routes>
      </PageTransition>
    </Router>
  );
}
