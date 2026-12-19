import React, { useEffect, useRef, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, BookOpen, Feather, Mail } from "lucide-react";
import { FaInstagram, FaYoutube } from "react-icons/fa";
import CinematicHero from "../components/CinematicHero";
import poetPortraitSecondary from "../assets/images/bhakti.jpg";
import poems from "../poemsData";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = [
  { id: "all", label: "सर्व" },
  { id: "प्रेम", label: "प्रेम" },
  { id: "जीवन", label: "जीवन" },
  { id: "आठवणी", label: "भावना" },
  { id: "भक्ती", label: "भक्ती" },
  { id: "निसर्ग", label: "निसर्ग" },
];

function getOpeningLines(content = "", maxLines = 3) {
  return content
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, maxLines);
}

function Home() {
  const pageRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState("all");

  // Lenis Smooth Scrolling synced with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Scroll-triggered editorial reveals for Sections 2, 4, 5
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".reveal-up").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 84%",
              once: true,
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const displayedPoems = useMemo(() => {
    if (activeCategory === "all") {
      const featured = poems.filter((p) => p.featured);
      return featured.length >= 6 ? featured.slice(0, 6) : poems.slice(0, 6);
    }
    return poems
      .filter((p) => Array.isArray(p.tags) && p.tags.includes(activeCategory))
      .slice(0, 6);
  }, [activeCategory]);

  return (
    <div ref={pageRef} className="bg-cream text-espresso overflow-x-hidden">
      {/* ═══════════════ SECTION 1: CINEMATIC 3D HERO ═══════════════ */}
      <CinematicHero />

      {/* ═══════════════ SECTION 2: POETRY COLLECTION ═══════════════ */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-ivory/60 border-y border-paper-border/70">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="reveal-up text-center lg:text-left">
              <p className="text-xs sm:text-sm font-semibold tracking-[0.18em] text-gold mb-2">
                काव्य संग्रह
              </p>
              <h2
                className="font-serif text-3xl sm:text-4xl font-semibold"
                style={{ color: "#7A1F2B" }}
              >
                निवडक कवितांची पानं
              </h2>
              <p className="text-sm sm:text-base text-espresso/75 mt-2 max-w-xl mx-auto lg:mx-0">
                रेवतीच्या काव्यसंग्रहातील निवडक मराठी कविता — विषय निवडा किंवा वाचण्यासाठी कोणत्याही कवितेवर क्लिक करा.
              </p>
            </div>

            {/* Category Tabs */}
            <div
              role="tablist"
              aria-label="Filter poetry collection by theme"
              className="inline-flex flex-nowrap items-center gap-1 bg-cream border border-paper-border rounded-full p-1 mx-auto lg:mx-0 max-w-full overflow-x-auto no-scrollbar"
            >
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`relative shrink-0 px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      active ? "text-espresso" : "text-espresso/65 hover:text-espresso"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="collection-tab-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-ivory border border-gold/40 shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {displayedPoems.map((poem, idx) => {
                const lines = getOpeningLines(poem.content, 3);
                return (
                  <article
                    key={poem.id}
                    className="group bg-ivory border border-paper-border rounded-2xl p-6 sm:p-7 shadow-paper hover:shadow-paper-hover hover:-translate-y-1 hover:border-rose/60 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-espresso/55 mb-4">
                        <span>0{idx + 1}</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-blush/50 text-espresso font-medium normal-case tracking-normal">
                          {(poem.tags && poem.tags[0]) || "कविता"}
                        </span>
                      </div>

                      <h3 className="font-serif text-2xl font-semibold text-espresso group-hover:text-accent transition-colors">
                        {poem.title}
                      </h3>

                      <p className="text-xs text-espresso/65 mt-1 line-clamp-1">
                        {poem.description}
                      </p>

                      <blockquote className="mt-4 pl-3.5 border-l-2 border-gold/60 font-serif text-sm sm:text-base text-espresso/80 leading-loose space-y-0.5">
                        {lines.map((line, i) => (
                          <p key={i} className="truncate">
                            {line}
                          </p>
                        ))}
                      </blockquote>
                    </div>

                    <div className="mt-6 pt-4 border-t border-paper-border/80 flex items-center justify-between">
                      <span className="text-xs text-espresso/55">{poem.year}</span>
                      <Link
                        to={`/poems/${poem.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover transition-colors"
                      >
                        <span>कविता वाचा</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <div className="mt-12 text-center">
            <Link
              to="/poems"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-espresso text-ivory text-sm font-medium hover:bg-accent transition-colors shadow-paper"
            >
              <BookOpen className="w-4 h-4" />
              <span>सर्व {poems.length} कविता पहा</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════ SECTION 4: ABOUT THE POET ═══════════════ */}
      <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-cream">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 reveal-up flex justify-center">
            <div className="relative w-full max-w-[260px] sm:max-w-[280px]">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl border border-gold/35 -rotate-2"
              />
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-ivory border border-paper-border shadow-paper">
                <img
                  src={poetPortraitSecondary}
                  alt="Revati Sandip Chavan"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 reveal-up text-center">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.18em] text-gold mb-3">
              कवयित्रीविषयी
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight"
              style={{ color: "#7A1F2B" }}
            >
              रेवती संदिप चव्हाण
            </h2>
            <p className="text-sm font-medium text-accent mt-1.5">
              १४ वर्षीय मराठी कवयित्री • “कलाकाव्यकुंज” काव्यसंग्रह
            </p>

            <p className="text-sm sm:text-base text-espresso/80 mt-5 leading-relaxed max-w-2xl mx-auto">
              लहानपणापासूनच कविता आणि कथा लेखन हे रेवतीचे जिव्हाळ्याचे विश्व बनले आहे. निसर्ग, मानवी नाती आणि दैनंदिन जीवनातील हळुवार क्षणांना शब्दांत गुंफून तिने प्रत्येक पिढीच्या मनाला भिडणाऱ्या कविता रचल्या आहेत.
            </p>

            <blockquote className="mt-6 inline-block pl-4 border-l-2 border-gold font-serif italic text-xl sm:text-2xl text-espresso text-left">
              &ldquo;शब्दांच्या जादूमध्ये, मी माझा आत्मा शोधते.&rdquo;
            </blockquote>

            <div className="mt-8 flex justify-center">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ivory border border-gold/45 text-espresso text-sm font-medium hover:border-rose hover:bg-blush/30 transition-colors shadow-sm"
              >
                <Feather className="w-4 h-4 text-gold" />
                <span>तिचा प्रवास व पुरस्कार पहा</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ SECTION 5: CLOSING / CONTACT ═══════════════ */}
      <section className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 bg-ivory/70 border-t border-paper-border/70">
        <div className="max-w-4xl mx-auto text-center reveal-up">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.18em] text-gold mb-3">
            संपर्क व संवाद
          </p>
          <h2
            className="font-serif text-3xl sm:text-5xl font-semibold leading-tight"
            style={{ color: "#7A1F2B" }}
          >
            प्रत्येक कथेची सुरुवात एका भावनेतून होते.
          </h2>
          <p className="text-sm sm:text-base text-espresso/75 mt-4 max-w-xl mx-auto leading-relaxed">
            काव्यवाचन, साहित्यिक कार्यक्रम किंवा वाचक अभिप्रायासाठी संपर्क साधा अथवा रेवतीच्या काव्यप्रवासाशी जोडलेले राहा.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-espresso text-ivory text-sm font-medium hover:bg-accent transition-colors shadow-paper"
            >
              <Mail className="w-4 h-4" />
              <span>संपर्क साधा</span>
            </Link>

            <a
              href="https://www.instagram.com/kalakavyakunj?igsh=MWdsMnc3OTRpM253Yw=="
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-cream border border-paper-border text-espresso text-sm font-medium hover:border-rose transition-colors"
            >
              <FaInstagram className="w-4 h-4 text-accent" />
              <span>@kalakavyakunj</span>
            </a>

            <a
              href="https://www.youtube.com/@sandipchavan2005"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-cream border border-paper-border text-espresso text-sm font-medium hover:border-rose transition-colors"
            >
              <FaYoutube className="w-4 h-4 text-accent" />
              <span>यूट्यूब</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
