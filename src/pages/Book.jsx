import React, { useEffect, useRef, useState, forwardRef } from "react";
import { Link } from "react-router-dom";
import HTMLFlipBook from "react-pageflip";
import * as pdfjsLib from "pdfjs-dist";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Loader2,
} from "lucide-react";

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

const PDF_URL = `${process.env.PUBLIC_URL || ""}/Kala%20Kunj%20Book.pdf`;

/* ── Single Flipbook Page Component ───────────────────────── */
const FlipPage = forwardRef(({ pageNumber, pdfDoc }, ref) => {
  const canvasRef = useRef(null);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let renderTask = null;

    async function renderPage() {
      if (!pdfDoc || !canvasRef.current) return;
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const viewport = page.getViewport({ scale: 1.8 });
        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        renderTask = page.render({ canvasContext: context, viewport });
        await renderTask.promise;
        if (!cancelled) setRendered(true);
      } catch {
        // Ignore cancelled render tasks
      }
    }

    renderPage();
    return () => {
      cancelled = true;
      if (renderTask) renderTask.cancel();
    };
  }, [pdfDoc, pageNumber]);

  return (
    <div
      ref={ref}
      className="bg-white border border-paper-border/60 shadow-inner flex items-center justify-center overflow-hidden select-none"
      onContextMenu={(e) => e.preventDefault()}
    >
      <canvas
        ref={canvasRef}
        className={`w-full h-full object-contain pointer-events-none transition-opacity duration-200 ${
          rendered ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
});

FlipPage.displayName = "FlipPage";

export default function Book() {
  const bookRef = useRef(null);
  const [pdfDoc, setPdfDoc] = useState(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [bookSize, setBookSize] = useState({ width: 380, height: 537 });
  const pinchStartDistRef = useRef(null);
  const pinchStartZoomRef = useRef(100);

  useEffect(() => {
    const updateSize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobile = vw < 768;
      setIsMobile(mobile);

      const availH = Math.max(360, vh - 220);
      const maxSingleW = mobile
        ? vw - 36
        : Math.floor(Math.min(vw - 72, 1120) / 2);

      const width = Math.max(260, Math.min(maxSingleW, Math.round(availH / 1.414)));
      const height = Math.round(width * 1.414);
      setBookSize({ width, height });
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function loadPdf() {
      try {
        setLoading(true);
        const res = await fetch(PDF_URL);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buffer = await res.arrayBuffer();
        const loadingTask = pdfjsLib.getDocument({ data: buffer });
        const doc = await loadingTask.promise;
        if (!cancelled) {
          setPdfDoc(doc);
          setNumPages(doc.numPages);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            `पुस्तक लोड करताना अडचण आली: ${err?.message || "Unknown error"}`
          );
          setLoading(false);
        }
      }
    }
    loadPdf();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleZoomOut = () => setZoom((z) => Math.max(80, z - 20));
  const handleZoomIn = () => setZoom((z) => Math.min(160, z + 20));
  const handleReset = () => setZoom(100);

  const getTouchDistance = (touches) => {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  };

  const handleTouchStart = (e) => {
    if (e.touches.length === 2) {
      pinchStartDistRef.current = getTouchDistance(e.touches);
      pinchStartZoomRef.current = zoom;
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches.length === 2 && pinchStartDistRef.current) {
      const dist = getTouchDistance(e.touches);
      const scale = dist / pinchStartDistRef.current;
      const nextZoom = Math.round(
        Math.min(180, Math.max(70, pinchStartZoomRef.current * scale))
      );
      setZoom(nextZoom);
    }
  };

  const handleTouchEnd = () => {
    pinchStartDistRef.current = null;
  };

  const pageWidth = bookSize.width;
  const pageHeight = bookSize.height;
  const spreadWidth = isMobile ? pageWidth : pageWidth * 2;
  const scaleFactor = zoom / 100;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Top Bar */}
      <div className="mb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>मुख्यपृष्ठ</span>
        </Link>
      </div>

      {/* Title */}
      <div className="text-center mb-6">
        <h1
          className="text-3xl sm:text-5xl font-bold tracking-wide"
          style={{
            color: "#7A1F2B",
            fontFamily: '"Amita", "Tiro Devanagari Marathi", serif',
          }}
        >
          कलाकाव्यकुंज
        </h1>
        <p className="text-sm text-ink-muted mt-3">
          पान उलटण्यासाठी पानाच्या कोपऱ्यावर क्लिक करा किंवा बाण वापरा
        </p>
      </div>

      {/* Flipbook Container */}
      <div
        className="relative bg-paper-warm/70 border border-paper-border rounded-2xl shadow-paper p-3 sm:p-6 flex flex-col items-center"
        onContextMenu={(e) => e.preventDefault()}
      >
        {/* Floating Zoom Controls Inside Read Area */}
        <div
          className="self-end mb-3 inline-flex items-center gap-1 rounded-full bg-paper-card/90 backdrop-blur-md border border-paper-border px-2 py-0.5 shadow-sm z-20"
          role="group"
          aria-label="Book zoom controls"
        >
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoom <= 80}
            aria-label="Zoom out"
            className="p-1.5 rounded-full text-ink-muted hover:text-accent hover:bg-paper-warm disabled:opacity-40 transition-colors"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="px-1.5 text-xs font-semibold text-ink min-w-[3rem] text-center">
            {zoom}%
          </span>
          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoom >= 160}
            aria-label="Zoom in"
            className="p-1.5 rounded-full text-ink-muted hover:text-accent hover:bg-paper-warm disabled:opacity-40 transition-colors"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          {zoom !== 100 && (
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset zoom"
              className="p-1.5 rounded-full text-ink-muted hover:text-accent hover:bg-paper-warm transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {loading && (
          <div className="py-24 flex flex-col items-center gap-3 text-ink-muted">
            <Loader2 className="w-7 h-7 animate-spin text-accent" />
            <p className="text-sm">पुस्तक उघडत आहे...</p>
          </div>
        )}

        {error && (
          <div className="py-16 text-center text-sm text-red-700">{error}</div>
        )}

        {!loading && !error && pdfDoc && (
          <>
            <div
              className="w-full overflow-auto py-2 touch-pan-x touch-pan-y"
              style={{ maxHeight: "80vh" }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className="mx-auto"
                style={{
                  width: `${Math.round(spreadWidth * scaleFactor)}px`,
                  height: `${Math.round(pageHeight * scaleFactor)}px`,
                }}
              >
                <div
                  className="transition-transform duration-150"
                  style={{
                    width: `${spreadWidth}px`,
                    height: `${pageHeight}px`,
                    transform: `scale(${scaleFactor})`,
                    transformOrigin: "top left",
                  }}
                >
                  <HTMLFlipBook
                    ref={bookRef}
                    width={pageWidth}
                    height={pageHeight}
                    size="fixed"
                    minWidth={280}
                    maxWidth={500}
                    minHeight={380}
                    maxHeight={700}
                    maxShadowOpacity={0.35}
                    showCover={true}
                    mobileScrollSupport={true}
                    usePortrait={isMobile}
                    onFlip={(e) => setCurrentPage(e.data)}
                    className="shadow-paper-hover"
                  >
                    {Array.from({ length: numPages }, (_, index) => (
                      <FlipPage
                        key={index + 1}
                        pageNumber={index + 1}
                        pdfDoc={pdfDoc}
                      />
                    ))}
                  </HTMLFlipBook>
                </div>
              </div>
            </div>

            {/* Page Navigation Controls */}
            <div className="mt-5 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => bookRef.current?.pageFlip()?.flipPrev()}
                disabled={currentPage === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-paper-card border border-paper-border text-xs sm:text-sm font-medium text-ink hover:border-accent hover:text-accent disabled:opacity-40 transition-colors shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>मागील पान</span>
              </button>

              <span className="text-xs sm:text-sm font-medium text-ink-muted">
                पान {currentPage + 1} / {numPages}
              </span>

              <button
                type="button"
                onClick={() => bookRef.current?.pageFlip()?.flipNext()}
                disabled={currentPage >= numPages - 1}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-paper-card border border-paper-border text-xs sm:text-sm font-medium text-ink hover:border-accent hover:text-accent disabled:opacity-40 transition-colors shadow-sm"
              >
                <span>पुढील पान</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
