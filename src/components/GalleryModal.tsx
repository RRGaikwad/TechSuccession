import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';

interface GalleryModalProps {
  title: string;
  images: string[];
  initialIndex?: number;
  onClose: () => void;
}

export default function GalleryModal({
  title,
  images,
  initialIndex = 0,
  onClose,
}: GalleryModalProps) {
  const [currentIndex, setCurrentIndex] = useState(
    Math.max(0, Math.min(images.length - 1, initialIndex))
  );
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const hasMultiple = images.length > 1;
  const currentUrl = images[currentIndex];

  const goPrev = () => {
    setZoomed(false);
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goNext = () => {
    setZoomed(false);
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && hasMultiple) {
        goPrev();
      } else if (e.key === 'ArrowRight' && hasMultiple) {
        goNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [hasMultiple, images.length, onClose]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (zoomed || !hasMultiple) return;
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (zoomed || !hasMultiple || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (delta > 50) {
      goPrev();
    } else if (delta < -50) {
      goNext();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} image gallery`}
      className="fixed inset-0 z-[100] bg-ink/92 text-paper flex flex-col"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between gap-4 px-4 sm:px-6 h-16 border-b border-white/15 shrink-0">
        <div className="min-w-0">
          <h3 className="font-heading text-base sm:text-lg font-semibold text-paper truncate">
            {title}
          </h3>
          <p className="font-mono text-xs text-paper/70">
            {currentIndex + 1} / {images.length}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setZoomed((prev) => !prev)}
            aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
            className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/20 text-paper hover:border-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {zoomed ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
          </button>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/20 text-paper hover:border-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main image stage */}
      <div
        className="relative flex-1 min-h-0 flex items-center justify-center p-4 sm:p-6 overflow-auto"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {hasMultiple && !zoomed && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-md border border-white/25 bg-ink/70 text-paper hover:bg-white/15 transition-colors absolute left-4 top-1/2 -translate-y-1/2 z-10 cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        <img
          src={currentUrl}
          alt={`${title} screenshot ${currentIndex + 1} of ${images.length}`}
          onClick={() => setZoomed((prev) => !prev)}
          className={`rounded-md bg-paper/5 transition-transform duration-200 select-none ${
            zoomed
              ? 'max-w-none w-[160%] sm:w-[140%] md:w-auto md:max-h-[140vh] cursor-zoom-out'
              : 'max-w-full max-h-[calc(100vh-11rem)] w-auto h-auto object-contain cursor-zoom-in'
          }`}
        />

        {hasMultiple && !zoomed && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-md border border-white/25 bg-ink/70 text-paper hover:bg-white/15 transition-colors absolute right-4 top-1/2 -translate-y-1/2 z-10 cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Bottom controls & thumbnail strip */}
      {hasMultiple && (
        <div className="border-t border-white/15 px-4 sm:px-6 py-3 shrink-0 bg-ink">
          <div className="flex items-center justify-center gap-2 overflow-x-auto max-w-full">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/20 text-paper shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 overflow-x-auto py-0.5">
              {images.map((url, idx) => {
                const active = idx === currentIndex;
                return (
                  <button
                    key={`${url}-${idx}`}
                    type="button"
                    onClick={() => {
                      setZoomed(false);
                      setCurrentIndex(idx);
                    }}
                    aria-label={`View screenshot ${idx + 1}`}
                    aria-current={active ? 'true' : undefined}
                    className={`w-16 h-11 rounded overflow-hidden border-2 bg-paper/10 shrink-0 transition-colors cursor-pointer ${
                      active ? 'border-cobalt' : 'border-white/15 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={url}
                      alt=""
                      className="w-full h-full object-contain"
                      loading="lazy"
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/20 text-paper shrink-0 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
