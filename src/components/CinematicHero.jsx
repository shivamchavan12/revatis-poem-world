import React, { useEffect, useRef, lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ArrowRight, Feather } from "lucide-react";

const HeroScene3D = lazy(() => import("./HeroScene3D"));

export default function CinematicHero() {
  const heroRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.fromTo(
          ".hero-fade",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 }
        );
      }
    }, heroRef);

    const canHover = window.matchMedia("(hover: hover)").matches;
    const handlePointerMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    if (canHover) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
    }

    return () => {
      ctx.revert();
      if (canHover) {
        window.removeEventListener("pointermove", handlePointerMove);
      }
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-[calc(100svh-4.75rem)] flex items-center bg-cream py-6 sm:py-10 overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
          {/* Left Editorial Copy (Centered) */}
          <div className="lg:col-span-7 order-2 lg:order-1 text-center">
            <p className="hero-fade inline-flex items-center justify-center gap-2.5 text-xs sm:text-base font-semibold tracking-[0.18em] text-gold mb-3 sm:mb-4">
              <span className="h-px w-6 bg-gold hidden sm:inline-block" />
              <span>शब्दांचे विश्व</span>
              <span className="h-px w-6 bg-gold hidden sm:inline-block" />
            </p>

            <h1
              className="hero-fade font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.2]"
              style={{ color: "#7A1F2B" }}
            >
              भावनांना शब्दांचा साज...
            </h1>

            <h2 className="hero-fade font-serif text-xl sm:text-3xl lg:text-4xl text-accent mt-2.5 sm:mt-3 leading-snug">
              मनाला भिडणारी प्रत्येक ओळ.
            </h2>

            <p className="hero-fade font-sans text-sm sm:text-lg text-ink-muted mt-4 sm:mt-5 leading-relaxed max-w-2xl mx-auto">
              निसर्ग, नाती आणि आयुष्यातील हळुवार क्षणांची कवितेतून केलेली सुंदर मांडणी — रेवतीच्या काव्यविश्वात आपले स्वागत.
            </p>

            <div className="hero-fade mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <Link
                to="/poems"
                id="hero-cta-poems"
                className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-espresso text-ivory text-sm sm:text-base font-medium hover:bg-accent transition-colors shadow-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <span>कविता संग्रह पहा</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/about"
                id="hero-cta-about"
                className="inline-flex items-center gap-2.5 px-5 sm:px-6 py-3.5 sm:py-4 rounded-full bg-ivory border border-paper-border text-espresso text-sm sm:text-base font-medium hover:border-accent/40 hover:bg-paper-warm/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <Feather className="w-4 h-4 text-gold" />
                <span>तिचा प्रवास जाणून घ्या</span>
              </Link>
            </div>
          </div>

          {/* Right Poetic 3D Open Book Element */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center lg:items-end">
            <div className="hero-fade w-full max-w-sm sm:max-w-md h-[240px] sm:h-[340px] lg:h-[420px]">
              <Suspense fallback={null}>
                <HeroScene3D mouseRef={mouseRef} />
              </Suspense>
            </div>
            <p
              className="hero-fade w-full max-w-sm sm:max-w-md text-center -mt-10 sm:-mt-14 lg:pb-2 text-3xl sm:text-5xl tracking-wide select-none"
              style={{
                color: "#7A1F2B",
                fontFamily: '"Amita", "Tiro Devanagari Marathi", serif',
              }}
            >
              कलाकाव्यकुंज
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
