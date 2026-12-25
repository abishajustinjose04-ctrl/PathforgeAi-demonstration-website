import { type RefObject, useEffect, useMemo, useState } from 'react';
import AOS from 'aos';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Maximize2, Play, Video } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  MEDIA_ASSETS,
  PROJECT_LINKS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/pathforgeData';
import type { LightboxImage } from './ScreenshotLightbox';

const EASE = [0.16, 1, 0.3, 1] as const;

interface PortfolioShowcaseProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  onOpenGalleryLightbox: (items: GalleryItem[], index: number) => void;
  onOpenVideoLightbox: (video: LightboxImage) => void;
}

export function PortfolioShowcase({
  videoRef,
  onOpenGalleryLightbox,
  onOpenVideoLightbox,
}: PortfolioShowcaseProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>('All Screenshots');
  const [videoStarted, setVideoStarted] = useState(false);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All Screenshots') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  // Refresh AOS trigger offsets smoothly when gallery height changes after filtering
  useEffect(() => {
    const timer = window.setTimeout(() => {
      AOS.refresh();
    }, 280);
    return () => window.clearTimeout(timer);
  }, [selectedCategory]);

  const handleStartVideo = () => {
    setVideoStarted(true);
    window.setTimeout(() => {
      videoRef.current?.play().catch(() => {
        // Native video controls remain available if browser blocks playback.
      });
    }, 60);
  };

  return (
    <section
      id="demo"
      className="border-t border-[#E8E2F5] bg-[#FAF9FF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <div
          data-aos="fade-up"
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#7654C8]">
              Application Showcase &amp; Video Demo
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.2vw,2.65rem)] font-extrabold leading-[1.13] tracking-[-0.02em] text-[#211B32]">
              Explore the Platform in{' '}
              <span className="font-serif font-normal italic text-[#7654C8]">
                Action.
              </span>
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.72] text-[#746E80]">
              Take a closer look at the interface and experiences available inside
              PathForge AI.
            </p>
          </div>

          <a
            href={PROJECT_LINKS.liveApp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start rounded-lg border border-[#E8E2F5] bg-white px-4.5 py-2.5 text-sm font-semibold text-[#211B32] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A78BFA] hover:bg-[#F1EDFF] whitespace-nowrap shrink-0 lg:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8]"
          >
            <span>Open Live Application</span>
            <ArrowUpRight className="h-4 w-4 text-[#7654C8]" aria-hidden="true" />
          </a>
        </div>

        {/* Dedicated Demonstration Video Card */}
        <div
          data-aos="zoom-in"
          data-aos-delay="100"
          className="mt-10 overflow-hidden rounded-2xl border border-[#E8E2F5] bg-white shadow-[0_24px_60px_-30px_rgba(33,27,50,0.22)]"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-[#E8E2F5] px-6 py-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F1EDFF] text-[#7654C8]">
                <Video className="h-4.5 w-4.5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#211B32]">
                  PathForge AI — Complete Walkthrough Demonstration
                </h3>
                <p className="text-xs text-[#746E80]">
                  Guided video showing student sign-in, dashboard navigation, and all nine modules
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                videoRef.current?.pause();
                onOpenVideoLightbox({
                  type: 'video',
                  src: MEDIA_ASSETS.demoVideo,
                  poster: MEDIA_ASSETS.signInScreen,
                  title: 'PathForge AI — Product Walkthrough Video',
                  caption: 'Full application walkthrough across all nine student modules',
                });
              }}
              className="inline-flex items-center gap-1.5 self-start rounded-lg border border-[#E8E2F5] bg-[#FAF9FF] px-3 py-1.5 text-xs font-semibold text-[#7654C8] transition-colors hover:border-[#A78BFA] hover:bg-[#F1EDFF] whitespace-nowrap sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8]"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open in Lightbox</span>
            </button>
          </div>

          <div className="relative aspect-video w-full bg-[#14111F]">
            <video
              ref={videoRef}
              controls
              preload="metadata"
              poster={MEDIA_ASSETS.signInScreen}
              onPlay={() => setVideoStarted(true)}
              className="h-full w-full object-contain"
            >
              <source src={MEDIA_ASSETS.demoVideo} type="video/mp4" />
              Your browser does not support embedded video playback.
            </video>

            {!videoStarted && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#211B32]/55 p-6 text-center backdrop-blur-[1px]">
                <button
                  type="button"
                  onClick={handleStartVideo}
                  aria-label="Play PathForge AI demonstration video"
                  className="group inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#7654C8] text-white shadow-xl shadow-[#7654C8]/40 transition-transform duration-200 hover:scale-105 hover:bg-[#6342B5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#211B32]"
                >
                  <Play className="ml-0.5 h-6 w-6 fill-white" aria-hidden="true" />
                </button>
                <p className="mt-4 text-sm font-semibold text-white">
                  Play Product Walkthrough Video
                </p>
                <p className="mt-1 max-w-md text-xs text-[#E8E2F5]">
                  Watch inline or open in theater lightbox view.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Isotope-Equivalent Filterable Portfolio Gallery */}
        <div className="mt-14">
          <div
            data-aos="fade-up"
            className="flex flex-col justify-between gap-4 border-b border-[#E8E2F5] pb-5 md:flex-row md:items-center"
          >
            <div>
              <h3 className="text-lg font-bold text-[#211B32]">
                Application Screenshot Gallery
              </h3>
              <p className="mt-0.5 text-xs text-[#746E80]">
                Filter by module category and click any screen to inspect it full-size
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-[#7654C8]">
              Showing {String(filteredItems.length).padStart(2, '0')} of{' '}
              {String(GALLERY_ITEMS.length).padStart(2, '0')}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Filter application screenshots by module"
            data-aos="fade-up"
            data-aos-delay="100"
            className="mt-5 flex flex-wrap gap-2"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8] ${
                    isActive
                      ? 'bg-[#7654C8] text-white shadow-sm shadow-[#7654C8]/25'
                      : 'border border-[#E8E2F5] bg-white text-[#211B32]/85 hover:border-[#A78BFA] hover:bg-[#F1EDFF]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Animated Multi-Column Portfolio Grid */}
          <motion.div
            layout
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => {
                const spanWide =
                  selectedCategory === 'All Screenshots' && item.featured;
                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    className={spanWide ? 'sm:col-span-2 lg:col-span-2' : ''}
                  >
                    <button
                      type="button"
                      onClick={() => onOpenGalleryLightbox(filteredItems, idx)}
                      className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#E8E2F5] bg-white text-left shadow-[0_12px_30px_-24px_rgba(33,27,50,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A78BFA] hover:shadow-[0_20px_44px_-24px_rgba(118,84,200,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8]"
                    >
                      <div className="relative w-full overflow-hidden bg-[#14111F]">
                        <img
                          src={item.src}
                          alt={item.alt}
                          referrerPolicy="no-referrer"
                          onLoad={() => AOS.refresh()}
                          className={`w-full transition-transform duration-500 group-hover:scale-[1.04] ${
                            spanWide
                              ? 'aspect-[16/9] sm:aspect-[21/10]'
                              : 'aspect-[16/10]'
                          } ${
                            item.captureType === 'live'
                              ? 'bg-[#0B0A10] object-contain'
                              : 'object-cover object-top'
                          }`}
                        />

                        {/* Hover Overlay Scrim */}
                        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#211B32]/85 via-[#211B32]/25 to-transparent p-5 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                          <div className="flex items-end justify-between gap-3 text-white">
                            <div className="min-w-0">
                              <p className="text-[11px] font-medium text-[#C4B5FD]">
                                {item.category}
                              </p>
                              <p className="mt-0.5 truncate text-sm font-bold">
                                {item.title}
                              </p>
                            </div>
                            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#7654C8] text-white">
                              <Maximize2 className="h-4 w-4" aria-hidden="true" />
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-1 items-center justify-between gap-4 border-t border-[#E8E2F5] px-5 py-3.5">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-[#211B32]">
                            {item.title}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-[#746E80]">
                            {item.subtitle}
                          </p>
                        </div>
                        <span className="shrink-0 text-xs font-medium text-[#7654C8]">
                          {item.captureType === 'live' ? 'Live Capture' : 'Walkthrough'}
                        </span>
                      </div>
                    </button>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
