import { ArrowDown, Maximize2 } from 'lucide-react';
import { HOW_IT_WORKS_STEPS, MEDIA_ASSETS } from '../data/pathforgeData';
import type { LightboxImage } from './ScreenshotLightbox';

interface HowItWorksSectionProps {
  onOpenLightbox: (image: LightboxImage) => void;
}

export function HowItWorksSection({ onOpenLightbox }: HowItWorksSectionProps) {
  return (
    <section
      id="how-it-works"
      className="border-t border-[#E8E2F5] bg-[#FAF9FF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <div data-aos="fade-up" className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-[#7654C8]">
            Student Entry Process
          </p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.2vw,2.65rem)] font-extrabold leading-[1.13] tracking-[-0.02em] text-[#211B32]">
            How PathForge AI Works.
          </h2>
          <p className="mt-4 max-w-[60ch] text-[15.5px] leading-[1.72] text-[#746E80]">
            Getting started takes four simple steps. Once you enter your dashboard, all
            nine modules are available independently—use whichever module matches what
            you need right now.
          </p>
        </div>

        {/* Connected 4-Step Numbered Process */}
        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-9 left-8 right-8 hidden h-[2px] bg-[#E8E2F5] lg:block"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <div
                key={item.step}
                data-aos="fade-up"
                data-aos-delay={String((idx + 1) * 100)}
                className="relative flex flex-col justify-between rounded-2xl border border-[#E8E2F5] bg-white p-6 shadow-[0_12px_30px_-22px_rgba(33,27,50,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A78BFA]"
              >
                <div>
                  <div className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#7654C8] font-mono text-sm font-semibold tabular-nums text-white shadow-sm shadow-[#7654C8]/25">
                    {item.step}
                  </div>
                  <h3 className="mt-5 text-base font-bold text-[#211B32]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.68] text-[#746E80]">
                    {item.description}
                  </p>
                </div>

                <p className="mt-5 border-t border-[#E8E2F5] pt-3 text-xs font-medium text-[#7654C8]">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Non-linear access clarification + Entry Screenshot Split */}
        <div className="mt-12 grid items-center gap-8 rounded-2xl border border-[#E8E2F5] bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div data-aos="fade-right" className="lg:col-span-6">
            <p className="text-xs font-semibold text-[#7654C8]">
              Flexible Student Flow
            </p>
            <h3 className="mt-2 text-xl font-bold text-[#211B32]">
              No Compulsory Linear Sequence After Sign-In
            </h3>
            <p className="mt-3 text-sm leading-[1.72] text-[#746E80]">
              After registering and setting up your student profile, you land on the
              central dashboard. From there, every module—from Performance Analysis and
              Resume Analyzer to Interview Coach—opens independently in any order you
              prefer.
            </p>
            <a
              href="#modules"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7654C8] transition-colors hover:text-[#6342B5]"
            >
              <span>Inspect all nine modules below</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div data-aos="zoom-out" data-aos-delay="100" className="lg:col-span-6">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  type: 'image',
                  src: MEDIA_ASSETS.signInScreen,
                  title: 'PathForge AI Sign-In & Entry Screen',
                  caption: 'Account-isolated entry screen introducing all nine modules',
                  alt: 'PathForge AI Sign-In screen showing Google authentication and platform overview',
                })
              }
              className="group block w-full overflow-hidden rounded-xl border border-[#E8E2F5] bg-[#14111F] text-left transition-all duration-200 hover:border-[#A78BFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8]"
            >
              <img
                src={MEDIA_ASSETS.signInScreen}
                alt="PathForge AI Google Sign-In and module overview entry screen"
                referrerPolicy="no-referrer"
                className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#14111F] px-4 py-2.5 text-xs text-white/85">
                <span className="truncate">Platform Entry · Google Sign-In Screen</span>
                <span className="inline-flex shrink-0 items-center gap-1 font-medium text-[#C4B5FD]">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Expand</span>
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
