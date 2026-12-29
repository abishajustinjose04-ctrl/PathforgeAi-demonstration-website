import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export type LightboxImage =
  | {
      type?: 'image';
      src: string;
      title: string;
      caption: string;
      alt: string;
    }
  | {
      type: 'video';
      src: string;
      poster?: string;
      title: string;
      caption: string;
    };

interface ScreenshotLightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  counterLabel?: string;
}

export function ScreenshotLightbox({
  image,
  onClose,
  onPrev,
  onNext,
  counterLabel,
}: ScreenshotLightboxProps) {
  useEffect(() => {
    if (!image) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [image, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {image && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Media preview: ${image.title}`}
        >
          <motion.button
            type="button"
            aria-label="Close lightbox preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#211B32]/78 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#E8E2F5]/30 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#E8E2F5] bg-white px-5 py-3.5">
              <div className="min-w-0">
                <h3 className="truncate text-sm font-bold text-[#211B32] sm:text-base">
                  {image.title}
                </h3>
                <p className="truncate text-xs text-[#746E80]">{image.caption}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {counterLabel && (
                  <span className="hidden font-mono text-xs tabular-nums text-[#746E80] sm:inline">
                    {counterLabel}
                  </span>
                )}
                {onPrev && (
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous screenshot"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8E2F5] bg-[#FAF9FF] text-[#211B32] transition-colors hover:bg-[#F1EDFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                {onNext && (
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next screenshot"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8E2F5] bg-[#FAF9FF] text-[#211B32] transition-colors hover:bg-[#F1EDFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8E2F5] bg-[#FAF9FF] text-[#211B32] transition-colors hover:bg-[#F1EDFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="overflow-auto bg-[#14111F] p-3 sm:p-5">
              {image.type === 'video' ? (
                <div className="mx-auto aspect-video w-full max-w-5xl overflow-hidden rounded-lg bg-black">
                  <video
                    controls
                    autoPlay
                    poster={image.poster}
                    className="h-full w-full object-contain"
                  >
                    <source src={image.src} type="video/mp4" />
                    Your browser does not support embedded video playback.
                  </video>
                </div>
              ) : (
                <img
                  src={image.src}
                  alt={image.alt}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[74vh] w-auto rounded-lg object-contain"
                />
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
