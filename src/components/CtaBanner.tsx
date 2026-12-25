import { ArrowDown, ArrowUpRight, Maximize2 } from 'lucide-react';
import { PROJECT_LINKS } from '../data/pathforgeData';
import type { LightboxImage } from './ScreenshotLightbox';

interface CtaBannerProps {
  onOpenLightbox: (image: LightboxImage) => void;
}

export function CtaBanner({ onOpenLightbox }: CtaBannerProps) {
  return (
    <section className="border-t border-[#E8E2F5] bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          data-aos="fade-up"
          className="overflow-hidden rounded-3xl border border-[#E8E2F5] bg-gradient-to-br from-[#F1EDFF] via-[#FAF9FF] to-[#E9E1FD] p-8 shadow-[0_24px_60px_-32px_rgba(118,84,200,0.28)] sm:p-10 lg:p-12"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Side: Heading, Supporting Text & Dual CTAs */}
            <div data-aos="fade-right" data-aos-delay="100" className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#7654C8]">
                PathForge AI Platform
              </p>
              <h2 className="mt-2.5 text-[clamp(1.8rem,3vw,2.5rem)] font-extrabold leading-[1.13] tracking-[-0.02em] text-[#211B32]">
                Ready to Explore Your{' '}
                <span className="font-serif font-normal italic text-[#7654C8]">
                  Path?
                </span>
              </h2>
              <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.7] text-[#746E80]">
                Discover the different ways PathForge AI supports students in
                understanding their progress, exploring careers and preparing for their
                future.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#modules"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#7654C8] px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-[#7654C8]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6342B5] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8] focus-visible:ring-offset-2"
                >
                  <span>Explore the Platform</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={PROJECT_LINKS.liveApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8CFF0] bg-white px-5 py-3 text-sm font-semibold text-[#211B32] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A78BFA] hover:bg-[#F1EDFF] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8] focus-visible:ring-offset-2"
                >
                  <span>Try Live Application</span>
                  <ArrowUpRight className="h-4 w-4 text-[#7654C8]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Side: Application Preview Card (zoom-in) */}
            <div data-aos="zoom-in" data-aos-delay="150" className="lg:col-span-5">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    type: 'image',
                    src: '/assets/aistudio/2_14987f88.png',
                    title: 'PathForge AI Workspace Dashboard',
                    caption: 'Central dashboard connecting all nine implemented student modules',
                    alt: 'PathForge AI workspace dashboard preview',
                  })
                }
                className="group block w-full overflow-hidden rounded-2xl border border-[#E8E2F5] bg-[#14111F] text-left shadow-[0_20px_48px_-24px_rgba(33,27,50,0.35)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8]"
              >
                <img
                  src="/assets/aistudio/2_14987f88.png"
                  alt="PathForge AI Dashboard preview inside the workspace"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#14111F] px-4 py-2.5 text-xs text-white/85">
                  <span className="truncate">PathForge AI · Central Dashboard</span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-medium text-[#C4B5FD]">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Preview</span>
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
