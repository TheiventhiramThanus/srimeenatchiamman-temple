import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router";
import { 
  ChevronLeft, 
  ChevronRight, 
  Download, 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  Minimize2, 
  Grid, 
  BookOpen, 
  Share2, 
  ArrowLeft,
  RotateCcw,
  Sparkles,
  Check
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const TOTAL_PAGES = 84;

export function BookReaderPage() {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showThumbnails, setShowThumbnails] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  // Preload neighboring pages for instantaneous flipping
  useEffect(() => {
    const pagesToPreload = [
      currentPage - 1,
      currentPage + 1,
      currentPage + 2
    ].filter(p => p >= 1 && p <= TOTAL_PAGES);

    pagesToPreload.forEach(p => {
      const img = new Image();
      img.src = `/books/pages/page-${p}.jpg`;
    });
  }, [currentPage]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        nextPage();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        prevPage();
      } else if (e.key === "Home") {
        goToPage(1);
      } else if (e.key === "End") {
        goToPage(TOTAL_PAGES);
      } else if (e.key === "Escape" && showThumbnails) {
        setShowThumbnails(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentPage, showThumbnails]);

  const nextPage = useCallback(() => {
    if (currentPage < TOTAL_PAGES) {
      setCurrentPage(prev => prev + 1);
      setZoomLevel(1);
    }
  }, [currentPage]);

  const prevPage = useCallback(() => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
      setZoomLevel(1);
    }
  }, [currentPage]);

  const goToPage = (page: number) => {
    const validPage = Math.max(1, Math.min(TOTAL_PAGES, page));
    setCurrentPage(validPage);
    setZoomLevel(1);
    setShowThumbnails(false);
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(2.5, prev + 0.25));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(0.75, prev - 0.25));
  };

  const handleResetZoom = () => {
    setZoomLevel(1);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch(err => {
        console.error("Fullscreen error:", err);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(err => {
        console.error("Exit fullscreen error:", err);
      });
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "சிறப்பு மலர் – புதிய நவகலச சிற்பத்தேர் வெள்ளோட்ட விழா (2016)",
        text: `ஸ்ரீ மீனாட்சி அம்மன் தேவஸ்தான சிறப்பு மலர் (பக்கம் ${currentPage} / ${TOTAL_PAGES})`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div 
      ref={containerRef}
      className={`min-h-screen flex flex-col ${
        isFullscreen ? "bg-black text-white" : "bg-[#FFF8DC] text-gray-900"
      }`}
    >
      {/* Top Bar / Header */}
      <header className="bg-gradient-to-r from-[#8B0000] via-[#700000] to-[#550000] text-white shadow-lg z-20 sticky top-0">
        <div className="container mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
          {/* Left: Back Link & Title */}
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="p-1.5 rounded-lg bg-black/20 hover:bg-black/40 text-[#FFD700] transition-colors flex items-center gap-1 text-xs"
              title="முகப்புக்குச் செல்க"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline font-bold">முகப்பு</span>
            </Link>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] bg-[#FFD700] text-[#8B0000] font-black px-2 py-0.2 rounded-full uppercase">
                  சிறப்பு மலர் (2016)
                </span>
                <span className="text-xs text-[#FFD700] hidden md:inline">
                  19.02.2016 • 84 பக்கங்கள்
                </span>
              </div>
              <h1 className="text-xs sm:text-sm md:text-base font-bold text-[#FFD700] leading-snug line-clamp-1">
                புதிய நவகலச சிற்பத்தேர் வெள்ளோட்ட விழா சிறப்பு மலர்
              </h1>
            </div>
          </div>

          {/* Right: Quick Action Controls */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Thumbnails Drawer Toggle */}
            <button
              onClick={() => setShowThumbnails(!showThumbnails)}
              className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                showThumbnails 
                  ? "bg-[#FFD700] text-[#8B0000]" 
                  : "bg-white/10 hover:bg-white/20 text-[#FFD700]"
              }`}
              title="அனைத்துப் பக்கங்கள் (Thumbnails)"
            >
              <Grid className="w-4 h-4" />
              <span className="hidden lg:inline">பக்கங்கள்</span>
            </button>

            {/* Zoom Controls (Hidden on small mobile) */}
            <div className="hidden sm:flex items-center bg-white/10 rounded-lg p-0.5 border border-white/20">
              <button
                onClick={handleZoomOut}
                disabled={zoomLevel <= 0.75}
                className="p-1.5 hover:bg-white/20 rounded text-[#FFD700] disabled:opacity-40"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-[11px] font-mono px-1.5 text-white">
                {Math.round(zoomLevel * 100)}%
              </span>
              <button
                onClick={handleZoomIn}
                disabled={zoomLevel >= 2.5}
                className="p-1.5 hover:bg-white/20 rounded text-[#FFD700] disabled:opacity-40"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              {zoomLevel !== 1 && (
                <button
                  onClick={handleResetZoom}
                  className="p-1.5 hover:bg-white/20 rounded text-amber-300"
                  title="Reset Zoom"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Fullscreen Toggle */}
            <button
              onClick={toggleFullscreen}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#FFD700] transition-colors"
              title={isFullscreen ? "Exit Fullscreen" : "Full Screen"}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            {/* Share Button */}
            <button
              onClick={handleShare}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#FFD700] transition-colors relative"
              title="பகிர்க"
            >
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Share2 className="w-4 h-4" />}
            </button>

            {/* Download Full PDF */}
            <a
              href="/books/temple-book-2016.pdf"
              download="Sri_Meenatchi_Amman_Chariot_Festival_Souvenir_2016.pdf"
              className="bg-[#FFD700] hover:bg-[#FFC700] text-[#8B0000] px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-md flex items-center gap-1.5"
              title="முழு PDF பதிவிறக்கம் (11 MB)"
            >
              <Download className="w-4 h-4" />
              <span className="hidden md:inline">PDF</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left / Main Page Viewer */}
        <main className="flex-1 flex flex-col items-center justify-between p-2 sm:p-4 overflow-auto">
          {/* Page Image Display Container with Navigation Buttons directly beside the book */}
          <div className="flex-1 flex items-center justify-center w-full my-auto py-2 px-1 sm:px-4">
            <div className="flex items-center justify-center gap-2 sm:gap-4 md:gap-6 max-w-full">
              {/* Previous Button - Left beside book */}
              <button
                onClick={prevPage}
                disabled={currentPage <= 1}
                className={`shrink-0 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-[#8B0000] text-[#FFD700] border-2 border-[#FFD700] shadow-[0_8px_20px_rgba(0,0,0,0.35)] flex items-center justify-center transition-all duration-200 ${
                  currentPage <= 1 
                    ? "opacity-25 cursor-not-allowed pointer-events-none" 
                    : "hover:bg-[#660000] hover:scale-110 hover:shadow-[0_0_15px_rgba(255,215,0,0.6)] active:scale-95 cursor-pointer"
                }`}
                title="முந்தைய பக்கம் (Previous Page - Arrow Left)"
                aria-label="முந்தைய பக்கம்"
              >
                <ChevronLeft className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 stroke-[2.5]" />
              </button>

              {/* Book Page Image */}
              <motion.div
                key={currentPage}
                initial={{ opacity: 0.8, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="relative rounded-xl shadow-2xl overflow-hidden bg-white border-2 border-[#FFD700]/70 max-w-full flex items-center justify-center"
                style={{
                  transform: `scale(${zoomLevel})`,
                  transformOrigin: "center center",
                  transition: "transform 0.2s ease-out",
                }}
              >
                <img
                  ref={imageRef}
                  src={`/books/pages/page-${currentPage}.jpg`}
                  alt={`சிறப்பு மலர் 2016 - பக்கம் ${currentPage}`}
                  className="max-h-[75vh] md:max-h-[78vh] w-auto object-contain select-none shadow-inner"
                  loading="eager"
                  onLoad={() => setIsLoading(false)}
                />
              </motion.div>

              {/* Next Button - Right beside book */}
              <button
                onClick={nextPage}
                disabled={currentPage >= TOTAL_PAGES}
                className={`shrink-0 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-[#8B0000] text-[#FFD700] border-2 border-[#FFD700] shadow-[0_8px_20px_rgba(0,0,0,0.35)] flex items-center justify-center transition-all duration-200 ${
                  currentPage >= TOTAL_PAGES 
                    ? "opacity-25 cursor-not-allowed pointer-events-none" 
                    : "hover:bg-[#660000] hover:scale-110 hover:shadow-[0_0_15px_rgba(255,215,0,0.6)] active:scale-95 cursor-pointer"
                }`}
                title="அடுத்த பக்கம் (Next Page - Arrow Right)"
                aria-label="அடுத்த பக்கம்"
              >
                <ChevronRight className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 stroke-[2.5]" />
              </button>
            </div>
          </div>

          {/* Bottom Floating Navigation Toolbar */}
          <div className="sticky bottom-4 w-full max-w-xl mx-auto bg-[#8B0000]/95 backdrop-blur-md text-white border-2 border-[#FFD700]/80 rounded-2xl px-4 py-2.5 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-3 z-40 mt-4">
            {/* Page Count & Prev/Next */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
              <button
                onClick={prevPage}
                disabled={currentPage <= 1}
                className="px-3 py-1.5 rounded-lg bg-[#FFD700] text-[#8B0000] font-bold text-xs disabled:opacity-40 hover:bg-[#FFC700] flex items-center gap-1 transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>முந்தையது</span>
              </button>

              <div className="flex items-center gap-1.5 text-xs font-bold text-[#FFD700]">
                <span>பக்கம்</span>
                <input
                  type="number"
                  min={1}
                  max={TOTAL_PAGES}
                  value={currentPage}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    if (!isNaN(val)) goToPage(val);
                  }}
                  className="w-12 px-1.5 py-0.5 rounded bg-black/40 text-center text-[#FFD700] font-mono border border-[#FFD700]/60 focus:outline-none"
                />
                <span className="text-gray-300">/ {TOTAL_PAGES}</span>
              </div>

              <button
                onClick={nextPage}
                disabled={currentPage >= TOTAL_PAGES}
                className="px-3 py-1.5 rounded-lg bg-[#FFD700] text-[#8B0000] font-bold text-xs disabled:opacity-40 hover:bg-[#FFC700] flex items-center gap-1 transition-all"
              >
                <span>அடுத்தது</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Page Slider */}
            <div className="w-full sm:flex-1 sm:max-w-xs flex items-center gap-2">
              <input
                type="range"
                min={1}
                max={TOTAL_PAGES}
                value={currentPage}
                onChange={(e) => goToPage(parseInt(e.target.value))}
                className="w-full accent-[#FFD700] cursor-pointer h-1.5 bg-black/40 rounded-lg"
              />
            </div>
          </div>
        </main>

        {/* Thumbnail Drawer (Slide-out) */}
        <AnimatePresence>
          {showThumbnails && (
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="absolute right-0 top-0 bottom-0 w-80 sm:w-96 bg-[#330000] border-l-2 border-[#FFD700] shadow-2xl z-30 flex flex-col text-white"
            >
              {/* Drawer Header */}
              <div className="p-4 bg-[#8B0000] border-b border-[#FFD700]/40 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm text-[#FFD700] flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" />
                    <span>அனைத்துப் பக்கங்களும்</span>
                  </h3>
                  <p className="text-[11px] text-gray-300">மொத்தம் {TOTAL_PAGES} பக்கங்கள்</p>
                </div>
                <button
                  onClick={() => setShowThumbnails(false)}
                  className="p-1 rounded-lg bg-black/30 hover:bg-black/50 text-[#FFD700] text-xs font-bold px-2 py-1"
                >
                  ✕ மூடு
                </button>
              </div>

              {/* Thumbnails Grid */}
              <div className="flex-1 overflow-y-auto p-3 grid grid-cols-2 gap-3 auto-rows-max content-start">
                {Array.from({ length: TOTAL_PAGES }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    onClick={() => goToPage(pageNum)}
                    className={`group relative rounded-xl overflow-hidden border-2 transition-all p-1.5 flex flex-col items-center shrink-0 w-full ${
                      currentPage === pageNum
                        ? "border-[#FFD700] bg-[#FFD700]/25 shadow-lg ring-2 ring-[#FFD700]/50"
                        : "border-transparent bg-black/40 hover:border-[#FFD700]/50 hover:bg-black/60"
                    }`}
                  >
                    <div className="w-full aspect-[2/3] rounded-lg overflow-hidden bg-white shadow flex items-center justify-center">
                      <img
                        src={`/books/pages/page-${pageNum}.jpg`}
                        alt={`பக்கம் ${pageNum}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                        loading="lazy"
                      />
                    </div>
                    <span className={`text-[11px] font-bold mt-1.5 shrink-0 ${
                      currentPage === pageNum ? "text-[#FFD700]" : "text-gray-300 group-hover:text-white"
                    }`}>
                      {pageNum === 1 ? "அட்டைப்படம் (Cover)" : `பக்கம் ${pageNum}`}
                    </span>
                  </button>
                ))}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
