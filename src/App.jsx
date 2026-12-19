import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Poems from "./pages/Poems";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PoemDetail from "./pages/PoemDetail";
import Book from "./pages/Book";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function ContentProtection() {
  useEffect(() => {
    const isEditable = (el) =>
      el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);

    const handleContextMenu = (e) => {
      if (!isEditable(e.target)) e.preventDefault();
    };

    const handleCopyOrCut = (e) => {
      if (!isEditable(e.target)) e.preventDefault();
    };

    const handleDragStart = (e) => {
      if (e.target && e.target.tagName === "IMG") e.preventDefault();
    };

    const handleKeyDown = (e) => {
      if (isEditable(e.target)) return;
      const key = e.key ? e.key.toLowerCase() : "";
      if ((e.ctrlKey || e.metaKey) && ["c", "x", "s", "u", "p"].includes(key)) {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("copy", handleCopyOrCut);
    document.addEventListener("cut", handleCopyOrCut);
    document.addEventListener("dragstart", handleDragStart);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("copy", handleCopyOrCut);
      document.removeEventListener("cut", handleCopyOrCut);
      document.removeEventListener("dragstart", handleDragStart);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <ContentProtection />
      <div className="min-h-screen flex flex-col bg-paper text-ink selection:bg-accent-soft selection:text-accent-hover">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/poems" element={<Poems />} />
            <Route path="/Poems" element={<Navigate to="/poems" replace />} />
            <Route path="/about" element={<About />} />
            <Route path="/book" element={<Book />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/poems/:id" element={<PoemDetail />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
