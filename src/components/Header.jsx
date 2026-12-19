import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, BookOpen } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", marathi: "मुख्यपृष्ठ", path: "/" },
  { label: "Poems", marathi: "कविता संग्रह", path: "/poems" },
  { label: "Book", marathi: "पुस्तक", path: "/book" },
  { label: "About", marathi: "प्रवास व पुरस्कार", path: "/about" },
  { label: "Contact", marathi: "संपर्क", path: "/contact" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.toLowerCase().startsWith(path);
  };

  const glassStyle = {
    backgroundColor: isScrolled
      ? "rgba(250, 248, 244, 0.72)"
      : "rgba(250, 248, 244, 0.52)",
    backdropFilter: "blur(14px) saturate(140%)",
    WebkitBackdropFilter: "blur(14px) saturate(140%)",
    border: "1px solid rgba(255, 255, 255, 0.58)",
    boxShadow: isScrolled
      ? "0 8px 28px rgba(31, 41, 36, 0.09)"
      : "0 4px 18px rgba(31, 41, 36, 0.05)",
  };

  return (
    <header className="sticky top-0 z-40 w-full pointer-events-none pt-3 sm:pt-4 pb-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] md:items-center gap-3">
        {/* Left Corner: Individual Name Pill */}
        <Link
          to="/"
          style={glassStyle}
          className="pointer-events-auto md:justify-self-start inline-flex items-center px-4 py-2 rounded-full whitespace-nowrap transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="font-serif text-sm sm:text-base lg:text-lg font-bold tracking-tight text-ink hover:text-accent transition-colors">
            Revati Sandip Chavan
          </span>
        </Link>

        {/* Center (Desktop): Individual Nav Pill */}
        <nav
          aria-label="Primary navigation"
          style={glassStyle}
          className="pointer-events-auto hidden md:flex items-center gap-1 justify-self-center rounded-full p-1 transition-all duration-300"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  active ? "text-accent" : "text-ink-muted hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="header-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-accent-soft/80 border border-accent/20"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Corner: Individual CTA Pill (Desktop) / Menu Pill (Mobile) */}
        <div className="pointer-events-auto flex items-center justify-self-end gap-2">
          <Link
            to="/poems"
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ink text-white text-xs sm:text-sm font-medium hover:bg-accent transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>कविता वाचा</span>
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            style={glassStyle}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-ink hover:text-accent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-auto fixed inset-0 bg-ink/20 backdrop-blur-[1px] md:hidden z-30"
              onClick={() => setIsMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-nav-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto md:hidden absolute left-4 right-4 top-full mt-1 bg-paper-card border border-paper-border rounded-2xl shadow-paper-hover z-40 p-3"
            >
              <ul className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const active = isActive(item.path);
                  return (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                          active
                            ? "bg-accent-soft text-accent"
                            : "text-ink hover:bg-paper-warm/60"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="text-xs text-ink-muted font-normal">
                          {item.marathi}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
