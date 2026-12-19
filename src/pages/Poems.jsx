import React, { useState, useMemo, useEffect } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  SlidersHorizontal,
  LayoutGrid,
  List,
  ArrowRight,
  Sparkles,
  BookOpen,
  Shuffle,
} from "lucide-react";
import poems from "../poemsData";

const QUICK_TOPICS = [
  "निसर्ग",
  "भक्ती",
  "जीवन",
  "आई",
  "कुटुंब",
  "प्रेम",
  "प्रेरणा",
  "आठवणी",
  "सण",
];

function Poems() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialTag = searchParams.get("tag");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState(initialTag || null);
  const [filterYear, setFilterYear] = useState("");
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("grid");
  const [showAdvanced, setShowAdvanced] = useState(false);

  useEffect(() => {
    if (initialTag && initialTag !== selectedTag) {
      setSelectedTag(initialTag);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialTag]);

  const allTags = useMemo(() => {
    const set = new Set(poems.flatMap((p) => p.tags || []));
    return Array.from(set).sort((a, b) => a.localeCompare(b, "mr"));
  }, []);

  const allYears = useMemo(() => {
    const set = new Set(poems.map((p) => p.year).filter(Boolean));
    return Array.from(set).sort().reverse();
  }, []);

  const handleTagSelect = (tag) => {
    const nextTag = selectedTag === tag ? null : tag;
    setSelectedTag(nextTag);
    if (nextTag) {
      setSearchParams({ tag: nextTag }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const handleRandomPoem = () => {
    if (!poems.length) return;
    const pick = poems[Math.floor(Math.random() * poems.length)];
    navigate(`/poems/${pick.id}`);
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedTag(null);
    setFilterYear("");
    setOnlyFeatured(false);
    setSortBy("newest");
    setSearchParams({}, { replace: true });
  };

  const filteredPoems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = poems.filter((poem) => {
      if (q) {
        const match =
          (poem.title && poem.title.toLowerCase().includes(q)) ||
          (poem.translit && poem.translit.toLowerCase().includes(q)) ||
          (poem.description && poem.description.toLowerCase().includes(q)) ||
          (poem.excerpt && poem.excerpt.toLowerCase().includes(q)) ||
          (Array.isArray(poem.tags) &&
            poem.tags.some((t) => t.toLowerCase().includes(q)));
        if (!match) return false;
      }

      if (selectedTag && !(poem.tags || []).includes(selectedTag)) {
        return false;
      }
      if (filterYear && poem.year !== filterYear) {
        return false;
      }
      if (onlyFeatured && !poem.featured) {
        return false;
      }
      return true;
    });

    list = [...list];
    if (sortBy === "newest") {
      list.sort((a, b) => (b.year || "").localeCompare(a.year || ""));
    } else if (sortBy === "oldest") {
      list.sort((a, b) => (a.year || "").localeCompare(b.year || ""));
    } else if (sortBy === "az") {
      list.sort((a, b) => (a.title || "").localeCompare(b.title || "", "mr"));
    } else if (sortBy === "za") {
      list.sort((a, b) => (b.title || "").localeCompare(a.title || "", "mr"));
    } else if (sortBy === "featured") {
      list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }
    return list;
  }, [searchQuery, selectedTag, filterYear, onlyFeatured, sortBy]);

  const hasActiveFilters =
    Boolean(searchQuery) ||
    Boolean(selectedTag) ||
    Boolean(filterYear) ||
    onlyFeatured;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header */}
      <div className="relative flex flex-col items-center justify-center gap-4 mb-8">
        <h1
          className="text-center text-4xl sm:text-5xl lg:text-6xl font-bold tracking-wide"
          style={{
            color: "#7A1F2B",
            fontFamily: '"Amita", "Tiro Devanagari Marathi", serif',
          }}
        >
          काव्य संग्रह
        </h1>

        <button
          type="button"
          onClick={handleRandomPoem}
          className="md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-ivory border border-paper-border text-sm font-medium text-espresso hover:border-accent/50 hover:text-accent transition-colors shadow-sm"
        >
          <Shuffle className="w-4 h-4 text-gold" />
          <span>अचानक कविता वाचा</span>
        </button>
      </div>

      {/* Glassmorphic Search & Controls Dock */}
      <div
        className="rounded-2xl p-3 sm:p-4 mb-5 border border-white/70 shadow-paper"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.58)",
          backdropFilter: "blur(14px) saturate(140%)",
          WebkitBackdropFilter: "blur(14px) saturate(140%)",
        }}
      >
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="शीर्षक, विषय किंवा टॅग शोधा (Search title or topic)..."
              aria-label="Search poems"
              className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-paper/90 border border-paper-border text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/15 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-ink-subtle hover:text-ink"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAdvanced((v) => !v)}
              aria-expanded={showAdvanced}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
                showAdvanced
                  ? "bg-espresso text-ivory border-espresso"
                  : "bg-paper/90 border-paper-border text-ink hover:border-ink-subtle"
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>फिल्टर</span>
            </button>

            <div
              className="inline-flex rounded-xl bg-paper/90 border border-paper-border p-1"
              role="group"
              aria-label="View mode"
            >
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
                aria-pressed={viewMode === "grid"}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === "grid"
                    ? "bg-paper-card text-espresso shadow-sm"
                    : "text-ink-subtle hover:text-ink"
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-label="List view"
                aria-pressed={viewMode === "list"}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === "list"
                    ? "bg-paper-card text-espresso shadow-sm"
                    : "text-ink-subtle hover:text-ink"
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 1-Tap Topic Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-3 mt-3 border-t border-paper-border/60 no-scrollbar">
          <button
            type="button"
            onClick={() => {
              setSelectedTag(null);
              setSearchParams({}, { replace: true });
            }}
            className={`relative shrink-0 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
              !selectedTag ? "text-ivory" : "text-ink-muted hover:text-ink"
            }`}
          >
            {!selectedTag && (
              <motion.span
                layoutId="poems-topic-pill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-full bg-accent"
              />
            )}
            <span className="relative z-10">सर्व ({poems.length})</span>
          </button>

          {QUICK_TOPICS.map((topic) => {
            const active = selectedTag === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => handleTagSelect(topic)}
                className={`relative shrink-0 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  active ? "text-ivory" : "text-ink-muted hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="poems-topic-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-espresso"
                  />
                )}
                <span className="relative z-10">{topic}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Expandable Advanced Filter Drawer */}
      <AnimatePresence>
        {showAdvanced && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="bg-paper-card border border-paper-border rounded-2xl p-5 mb-6 shadow-paper"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label htmlFor="filter-tag" className="block text-xs font-medium text-ink-muted mb-1.5">
                  सर्व विषय (All Topics)
                </label>
                <select
                  id="filter-tag"
                  value={selectedTag || ""}
                  onChange={(e) => {
                    const val = e.target.value || null;
                    setSelectedTag(val);
                    if (val) setSearchParams({ tag: val }, { replace: true });
                    else setSearchParams({}, { replace: true });
                  }}
                  className="w-full px-3 py-2.5 rounded-lg bg-paper border border-paper-border text-sm text-ink focus:outline-none focus:border-accent"
                >
                  <option value="">सर्व विषय</option>
                  {allTags.map((tag) => (
                    <option key={tag} value={tag}>
                      {tag}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="filter-year" className="block text-xs font-medium text-ink-muted mb-1.5">
                  वर्ष (Year)
                </label>
                <select
                  id="filter-year"
                  value={filterYear}
                  onChange={(e) => setFilterYear(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg bg-paper border border-paper-border text-sm text-ink focus:outline-none focus:border-accent"
                >
                  <option value="">सर्व वर्षे</option>
                  {allYears.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="sort-poems" className="block text-xs font-medium text-ink-muted mb-1.5">
                  क्रमवारी (Sort By)
                </label>
                <select
                  id="sort-poems"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg bg-paper border border-paper-border text-sm text-ink focus:outline-none focus:border-accent"
                >
                  <option value="newest">नवीनतम (Newest)</option>
                  <option value="oldest">जुनेतम (Oldest)</option>
                  <option value="az">शीर्षक (अ → ज्ञ)</option>
                  <option value="za">शीर्षक (ज्ञ → अ)</option>
                  <option value="featured">विशेष कविता प्रथम</option>
                </select>
              </div>

              <div className="flex items-end gap-2">
                <button
                  type="button"
                  onClick={() => setOnlyFeatured((v) => !v)}
                  className={`flex-1 py-2.5 px-3 rounded-lg border text-sm font-medium transition-colors ${
                    onlyFeatured
                      ? "bg-ochre-soft border-ochre text-ink"
                      : "bg-paper border-paper-border text-ink-muted hover:text-ink"
                  }`}
                >
                  विशेष कविता
                </button>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="py-2.5 px-3 rounded-lg border border-paper-border text-sm text-ink-muted hover:text-accent transition-colors"
                >
                  रीसेट
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 text-xs sm:text-sm text-ink-muted">
        <div className="flex flex-wrap items-center gap-2">
          <span>
            <strong className="text-ink font-semibold">{filteredPoems.length}</strong> कविता सापडल्या
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-accent hover:underline font-medium ml-1"
            >
              फिल्टर काढा (Reset)
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {filteredPoems.length === 0 ? (
        <div className="bg-paper-card border border-paper-border rounded-2xl p-12 text-center shadow-paper">
          <BookOpen className="w-8 h-8 text-ink-subtle mx-auto mb-3" />
          <h2 className="font-serif text-xl font-bold text-ink">
            कोणतीही कविता सापडली नाही
          </h2>
          <p className="text-sm text-ink-muted mt-1.5">
            कृपया वेगळे शब्द वापरून शोधा किंवा फिल्टर रीसेट करा.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 px-5 py-2.5 rounded-full bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-colors"
          >
            सर्व कविता पहा
          </button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPoems.map((poem, idx) => (
            <Link
              key={poem.id}
              to={`/poems/${poem.id}`}
              className="group bg-paper-card border border-paper-border rounded-2xl p-5 sm:p-6 shadow-paper hover:shadow-paper-hover hover:-translate-y-1 hover:border-accent/40 transition-all duration-200 flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2 text-xs text-ink-subtle">
                    <span className="font-mono text-[11px]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>•</span>
                    <span>{poem.year}</span>
                  </div>
                  {poem.featured && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-ochre-soft text-[11px] font-medium text-ink">
                      <Sparkles className="w-3 h-3 text-ochre" />
                      विशेष
                    </span>
                  )}
                </div>

                <h2
                  className="text-2xl sm:text-3xl font-bold text-ink text-center py-3 group-hover:text-accent transition-colors"
                  style={{ fontFamily: '"Kalam", "Amita", "Tiro Devanagari Marathi", serif' }}
                >
                  {poem.title}
                </h2>
              </div>

              <div className="mt-4 pt-4 border-t border-paper-border/70 flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(poem.tags || []).slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-paper-warm text-[11px] text-ink-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent shrink-0">
                  वाचा
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="divide-y divide-paper-border bg-paper-card border border-paper-border rounded-2xl shadow-paper overflow-hidden">
          {filteredPoems.map((poem, idx) => (
            <Link
              key={poem.id}
              to={`/poems/${poem.id}`}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 hover:bg-paper-warm/40 transition-colors focus:outline-none focus-visible:bg-paper-warm/60"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="font-mono text-xs text-ink-subtle">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2
                    className="text-xl sm:text-2xl font-bold text-ink group-hover:text-accent transition-colors"
                    style={{ fontFamily: '"Kalam", "Amita", "Tiro Devanagari Marathi", serif' }}
                  >
                    {poem.title}
                  </h2>
                  <span className="text-xs text-ink-subtle">{poem.year}</span>
                  {poem.featured && (
                    <span className="px-2 py-0.5 rounded-full bg-ochre-soft text-[11px] font-medium text-ink">
                      विशेष
                    </span>
                  )}
                </div>
                <p className="text-sm text-ink-muted mt-1 line-clamp-1">
                  {poem.description || poem.excerpt}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="hidden md:flex gap-1.5">
                  {(poem.tags || []).slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-paper-warm text-xs text-ink-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1 text-sm font-medium text-accent">
                  वाचा
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default Poems;
