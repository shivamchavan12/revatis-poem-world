import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Share2,
  Copy,
  Check,
  BookOpen,
} from "lucide-react";
import { FaWhatsapp, FaFacebookF, FaXTwitter } from "react-icons/fa6";
import poemData from "../poemsData";

const FONT_SIZE_KEY = "revati_reader_font_size";

const SIZE_CLASSES = {
  sm: "text-base sm:text-lg leading-[1.95]",
  md: "text-lg sm:text-xl leading-[2.05]",
  lg: "text-xl sm:text-2xl leading-[2.15]",
};

const PoemDetail = () => {
  const { id } = useParams();

  const currentIndex = poemData.findIndex(
    (p) => p.id === parseInt(id, 10) || p.id === id
  );
  const poem = currentIndex >= 0 ? poemData[currentIndex] : null;
  const prevPoem = currentIndex > 0 ? poemData[currentIndex - 1] : null;
  const nextPoem =
    currentIndex >= 0 && currentIndex < poemData.length - 1
      ? poemData[currentIndex + 1]
      : null;

  const [fontSize, setFontSize] = useState(() => {
    try {
      return localStorage.getItem(FONT_SIZE_KEY) || "md";
    } catch {
      return "md";
    }
  });

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(FONT_SIZE_KEY, fontSize);
    } catch {
      // Ignore storage errors
    }
  }, [fontSize]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleNativeShare = async () => {
    if (!poem) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${poem.title} — रेवती संदिप चव्हाण`,
          text: poem.description || poem.title,
          url: window.location.href,
        });
      } catch {
        // User cancelled share
      }
    } else {
      handleCopyLink();
    }
  };

  if (!poem) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <BookOpen className="w-10 h-10 text-ink-subtle mx-auto mb-3" />
        <h1 className="font-serif text-2xl font-bold text-ink">
          कविता सापडली नाही
        </h1>
        <p className="text-sm text-ink-muted mt-2">
          The requested poem could not be found.
        </p>
        <Link
          to="/poems"
          className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>काव्यसंग्रहाकडे परत जा</span>
        </Link>
      </div>
    );
  }

  const encodedUrl = encodeURIComponent(window.location.href);
  const encodedTitle = encodeURIComponent(`${poem.title} — रेवती संदिप चव्हाण`);

  return (
    <div className="w-full min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Top Bar: Back + Reader Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <Link
          to="/poems"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>सर्व कविता</span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="text-xs text-ink-subtle hidden sm:inline mr-1">
            अक्षर आकार:
          </span>
          <div
            className="inline-flex items-center rounded-lg bg-paper-card border border-paper-border p-0.5"
            role="group"
            aria-label="Adjust reading font size"
          >
            {[
              { key: "sm", label: "A-" },
              { key: "md", label: "A" },
              { key: "lg", label: "A+" },
            ].map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setFontSize(opt.key)}
                aria-pressed={fontSize === opt.key}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                  fontSize === opt.key
                    ? "bg-ink text-white"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Book-Page Textured Canvas Reading Card */}
      <article
        className="relative border border-paper-border rounded-2xl shadow-paper overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #FFFDF9 0%, #FAF5EC 100%)",
        }}
      >
        {/* Visible Woven Canvas & Paper Grain Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.09]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(73,53,47,0.06) 0px, rgba(73,53,47,0.06) 1px, transparent 1px, transparent 6px), repeating-linear-gradient(90deg, rgba(73,53,47,0.06) 0px, rgba(73,53,47,0.06) 1px, transparent 1px, transparent 6px), url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {poem.backgroundImage && (
          <div className="relative z-10 p-4 sm:p-6 pb-0">
            <div className="aspect-[16/7] w-full overflow-hidden rounded-xl bg-paper-warm">
              <img
                src={poem.backgroundImage}
                alt={poem.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}

        <div className="relative z-10 p-5 sm:p-8">
          <div className="border border-gold/25 rounded-xl p-5 sm:p-8 md:p-10">
            {/* Header */}
            <header className="text-center border-b border-paper-border pb-6 mb-8">
              <div className="flex items-center justify-start gap-2 text-xs text-ink-subtle mb-4">
                <span>कविता {currentIndex + 1} / {poemData.length}</span>
                {poem.year && (
                  <>
                    <span>•</span>
                    <span>{poem.year}</span>
                  </>
                )}
              </div>

              <h1
                className="font-serif text-3xl sm:text-4xl font-bold leading-snug"
                style={{ color: "#7A1F2B" }}
              >
                {poem.title}
              </h1>

            <p className="text-sm text-accent font-medium mt-2">
              — {poem.author || "रेवती संदिप चव्हाण"}
            </p>

            {poem.description && (
              <p className="text-sm text-ink-muted mt-3 max-w-lg mx-auto">
                {poem.description}
              </p>
            )}
          </header>

          {/* Poem Body */}
          <div
            className={`font-serif text-ink whitespace-pre-line max-w-prose mx-auto text-center sm:text-left ${SIZE_CLASSES[fontSize]}`}
          >
            {poem.content.trim()}
          </div>

          {/* Tags */}
          {Array.isArray(poem.tags) && poem.tags.length > 0 && (
            <div className="mt-10 pt-6 border-t border-paper-border flex flex-wrap items-center justify-center gap-2">
              {poem.tags.map((tag) => (
                <Link
                  key={tag}
                  to={`/poems?tag=${encodeURIComponent(tag)}`}
                  className="px-3 py-1 rounded-full bg-paper-warm border border-paper-border text-xs text-ink-muted hover:text-accent hover:border-accent/40 transition-colors"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}

          {/* Share Section */}
          <div className="mt-8 pt-6 border-t border-paper-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs font-medium text-ink-muted">
              ही कविता शेअर करा (Share this poem):
            </span>

            <div className="flex items-center gap-2">
              <a
                href={`https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on WhatsApp"
                className="w-9 h-9 rounded-full bg-paper border border-paper-border flex items-center justify-center text-ink-muted hover:text-emerald-700 hover:border-emerald-300 transition-colors"
              >
                <FaWhatsapp className="w-4 h-4" />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on X"
                className="w-9 h-9 rounded-full bg-paper border border-paper-border flex items-center justify-center text-ink-muted hover:text-ink hover:border-ink-subtle transition-colors"
              >
                <FaXTwitter className="w-3.5 h-3.5" />
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Facebook"
                className="w-9 h-9 rounded-full bg-paper border border-paper-border flex items-center justify-center text-ink-muted hover:text-blue-700 hover:border-blue-300 transition-colors"
              >
                <FaFacebookF className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={handleCopyLink}
                aria-label="Copy link"
                className="inline-flex items-center gap-1.5 px-3 h-9 rounded-full bg-paper border border-paper-border text-xs font-medium text-ink-muted hover:text-accent hover:border-accent/40 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span className="text-emerald-700">कॉपी झाले!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>लिंक</span>
                  </>
                )}
              </button>
              {typeof navigator !== "undefined" && navigator.share && (
                <button
                  type="button"
                  onClick={handleNativeShare}
                  aria-label="More share options"
                  className="w-9 h-9 rounded-full bg-paper border border-paper-border flex items-center justify-center text-ink-muted hover:text-accent transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
        </div>
      </article>

      {/* Previous / Next Page-Turn Navigation */}
      <nav
        aria-label="Poem pagination"
        className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        {prevPoem ? (
          <Link
            to={`/poems/${prevPoem.id}`}
            className="group bg-paper-card border border-paper-border rounded-xl p-4 hover:border-accent/40 transition-colors flex items-center gap-3"
          >
            <ArrowLeft className="w-4 h-4 text-ink-subtle group-hover:text-accent shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-ink-subtle">
                मागील कविता
              </p>
              <p className="font-serif text-base font-bold text-ink group-hover:text-accent truncate">
                {prevPoem.title}
              </p>
            </div>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {nextPoem && (
          <Link
            to={`/poems/${nextPoem.id}`}
            className="group bg-paper-card border border-paper-border rounded-xl p-4 hover:border-accent/40 transition-colors flex items-center justify-end gap-3 text-right"
          >
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-ink-subtle">
                पुढील कविता
              </p>
              <p className="font-serif text-base font-bold text-ink group-hover:text-accent truncate">
                {nextPoem.title}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-ink-subtle group-hover:text-accent shrink-0" />
          </Link>
        )}
      </nav>
      </div>
    </div>
  );
};

export default PoemDetail;
