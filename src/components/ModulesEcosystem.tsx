import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileSearch,
  GraduationCap,
  LayoutDashboard,
  Map,
  Maximize2,
  MessageSquare,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { A11y, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import { MODULES } from '../data/pathforgeData';
import type { LightboxImage } from './ScreenshotLightbox';
import { FactualCounter } from './FactualCounter';

const MODULE_ICONS: Record<string, typeof LayoutDashboard> = {
  dashboard: LayoutDashboard,
  'student-management': Users,
  'performance-analysis': BarChart3,
  'resume-analyzer': FileSearch,
  'career-recommendation': Compass,
  'learning-roadmap': Map,
  'admission-assistant': GraduationCap,
  'interview-coach': MessageSquare,
  'career-trust': ShieldCheck,
};

interface ModulesEcosystemProps {
  activeModuleId: string;
  onSelectModule: (moduleId: string) => void;
  onOpenLightbox: (image: LightboxImage) => void;
}

export function ModulesEcosystem({
  activeModuleId,
  onSelectModule,
  onOpenLightbox,
}: ModulesEcosystemProps) {
  const spotlightSwiperRef = useRef<SwiperInstance | null>(null);
  const cardsSwiperRef = useRef<SwiperInstance | null>(null);
  const [cardsBeginning, setCardsBeginning] = useState(true);
  const [cardsEnd, setCardsEnd] = useState(false);

  const activeIndex = Math.max(
    0,
    MODULES.findIndex((m) => m.id === activeModuleId)
  );
  const activeModule = MODULES[activeIndex];

  useEffect(() => {
    const swiper = spotlightSwiperRef.current;
    if (swiper && swiper.activeIndex !== activeIndex) {
      swiper.slideTo(activeIndex);
    }
  }, [activeIndex]);

  const handleSelectByIndex = (idx: number) => {
    const normalized = (idx + MODULES.length) % MODULES.length;
    onSelectModule(MODULES[normalized].id);
    spotlightSwiperRef.current?.slideTo(normalized);
  };

  const handlePrevSpotlight = () => handleSelectByIndex(activeIndex - 1);
  const handleNextSpotlight = () => handleSelectByIndex(activeIndex + 1);

  return (
    <section
      id="modules"
      className="border-t border-[#E8E2F5] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading + Spotlight Carousel Controls */}
        <div
          data-aos="fade-up"
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#7654C8]">
              <FactualCounter target={9} /> Implemented Modules
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.2vw,2.65rem)] font-extrabold leading-[1.13] tracking-[-0.02em] text-[#211B32]">
              Explore the PathForge AI{' '}
              <span className="font-serif font-normal italic text-[#7654C8]">
                Ecosystem.
              </span>
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.7] text-[#746E80]">
              All nine modules below are currently implemented in the application. Swipe,
              use the arrows, or select any card below to inspect what each module offers.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handlePrevSpotlight}
              aria-label="Previous module"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8E2F5] bg-[#FAF9FF] text-[#211B32] transition-all duration-200 hover:border-[#A78BFA] hover:bg-[#F1EDFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8]"
            >
              <ChevronLeft className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
            <span className="min-w-[58px] text-center font-mono text-xs font-medium tabular-nums text-[#746E80]">
              {activeModule.number} / 09
            </span>
            <button
              type="button"
              onClick={handleNextSpotlight}
              aria-label="Next module"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8E2F5] bg-[#FAF9FF] text-[#211B32] transition-all duration-200 hover:border-[#A78BFA] hover:bg-[#F1EDFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8]"
            >
              <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Tab Strip */}
        <div
          role="tablist"
          aria-label="PathForge AI Modules"
          data-aos="fade-up"
          data-aos-delay="100"
          className="no-scrollbar mt-10 flex gap-2 overflow-x-auto border-b border-[#E8E2F5] pb-3.5"
        >
          {MODULES.map((mod, idx) => {
            const isActive = mod.id === activeModule.id;
            return (
              <button
                key={mod.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleSelectByIndex(idx)}
                className={`flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8] ${
                  isActive
                    ? 'bg-[#7654C8] text-white shadow-sm shadow-[#7654C8]/25'
                    : 'bg-[#F1EDFF]/70 text-[#211B32]/80 hover:bg-[#F1EDFF] hover:text-[#7654C8]'
                }`}
              >
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive ? 'text-[#E9D5FF]' : 'text-[#7654C8]'
                  }`}
                >
                  {mod.number}
                </span>
                <span>{mod.name}</span>
              </button>
            );
          })}
        </div>

        {/* Primary Touch-Swipeable Spotlight Swiper */}
        <div
          data-aos="zoom-in"
          data-aos-delay="150"
          className="mt-8 overflow-hidden rounded-2xl border border-[#E8E2F5] bg-[#FAF9FF] p-6 sm:p-8"
        >
          <Swiper
            modules={[Keyboard, A11y]}
            slidesPerView={1}
            spaceBetween={24}
            speed={420}
            keyboard={{ enabled: true }}
            onSwiper={(swiper) => {
              spotlightSwiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => {
              const mod = MODULES[swiper.activeIndex];
              if (mod && mod.id !== activeModuleId) {
                onSelectModule(mod.id);
              }
            }}
          >
            {MODULES.map((mod, idx) => {
              const Icon = MODULE_ICONS[mod.id] ?? LayoutDashboard;
              const nextMod = MODULES[(idx + 1) % MODULES.length];
              return (
                <SwiperSlide key={mod.id}>
                  <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
                    <div className="flex flex-col justify-between lg:col-span-5">
                      <div>
                        <div className="flex items-center gap-3">
                          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#7654C8] text-white">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <div className="text-xs text-[#746E80]">
                            <span className="font-mono font-semibold tabular-nums text-[#7654C8]">
                              Module {mod.number}
                            </span>
                            <span className="mx-1.5" aria-hidden="true">
                              ·
                            </span>
                            <span>Implemented in Application</span>
                          </div>
                        </div>

                        <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-[#211B32]">
                          {mod.name}
                        </h3>
                        <p className="mt-2 text-sm font-semibold text-[#7654C8]">
                          {mod.shortDesc}
                        </p>
                        <p className="mt-3 text-[14.5px] leading-[1.7] text-[#746E80]">
                          {mod.description}
                        </p>

                        <ul className="mt-5 space-y-2.5">
                          {mod.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#211B32]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#7654C8]"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#E8E2F5] pt-4">
                        <div className="flex items-center gap-1.5" aria-label="Module pagination">
                          {MODULES.map((dotMod, dotIdx) => {
                            const active = dotMod.id === activeModule.id;
                            return (
                              <button
                                key={dotMod.id}
                                type="button"
                                onClick={() => handleSelectByIndex(dotIdx)}
                                aria-label={`Select module ${dotMod.number}: ${dotMod.name}`}
                                className={`h-2 rounded-full transition-all duration-200 ${
                                  active
                                    ? 'w-6 bg-[#7654C8]'
                                    : 'w-2 bg-[#C4B5FD]/70 hover:bg-[#A78BFA]'
                                }`}
                              />
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={handleNextSpotlight}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#7654C8] transition-colors hover:text-[#6342B5] whitespace-nowrap"
                        >
                          <span>Next: {nextMod.name}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col justify-center lg:col-span-7">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenLightbox({
                            type: 'image',
                            src: mod.screenshot,
                            title: `${mod.number}. ${mod.name}`,
                            caption: mod.captureNote,
                            alt: mod.screenshotAlt,
                          })
                        }
                        className="group relative overflow-hidden rounded-2xl border border-[#E8E2F5] bg-[#14111F] text-left shadow-[0_22px_54px_-28px_rgba(33,27,50,0.3)] transition-all duration-200 hover:border-[#A78BFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8]"
                      >
                        <img
                          src={mod.screenshot}
                          alt={mod.screenshotAlt}
                          referrerPolicy="no-referrer"
                          className={`w-full transition-transform duration-500 group-hover:scale-[1.02] ${
                            mod.captureType === 'live'
                              ? 'aspect-[16/10] bg-[#0B0A10] object-contain'
                              : 'aspect-[16/9] object-cover object-top'
                          }`}
                        />
                        <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#14111F] px-4 py-3 text-xs text-white/85">
                          <span className="truncate">{mod.captureNote}</span>
                          <span className="inline-flex shrink-0 items-center gap-1.5 font-medium text-[#C4B5FD]">
                            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Expand</span>
                          </span>
                        </div>
                      </button>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

        {/* Responsive Multi-Slide Swiper Quick-Browse Strip */}
        <div data-aos="fade-up" className="mt-12">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-[#211B32]">
                Browse All Nine Modules
              </h3>
              <p className="text-xs text-[#746E80]">
                Swipe or scroll through module cards and tap any card to view it above
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => cardsSwiperRef.current?.slidePrev()}
                disabled={cardsBeginning}
                aria-label="Scroll module cards left"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8E2F5] bg-white text-[#211B32] transition-colors hover:border-[#A78BFA] hover:bg-[#F1EDFF] disabled:opacity-40 disabled:pointer-events-none"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => cardsSwiperRef.current?.slideNext()}
                disabled={cardsEnd}
                aria-label="Scroll module cards right"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8E2F5] bg-white text-[#211B32] transition-colors hover:border-[#A78BFA] hover:bg-[#F1EDFF] disabled:opacity-40 disabled:pointer-events-none"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="overflow-hidden">
            <Swiper
              modules={[A11y]}
              spaceBetween={16}
              slidesPerView={1.15}
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 20 },
              }}
              onSwiper={(swiper) => {
                cardsSwiperRef.current = swiper;
                setCardsBeginning(swiper.isBeginning);
                setCardsEnd(swiper.isEnd);
              }}
              onSlideChange={(swiper) => {
                setCardsBeginning(swiper.isBeginning);
                setCardsEnd(swiper.isEnd);
              }}
            >
              {MODULES.map((mod, idx) => {
                const Icon = MODULE_ICONS[mod.id] ?? LayoutDashboard;
                const isSelected = mod.id === activeModule.id;
                return (
                  <SwiperSlide key={mod.id} className="h-auto">
                    <button
                      type="button"
                      onClick={() => handleSelectByIndex(idx)}
                      className={`group flex h-full w-full flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8] ${
                        isSelected
                          ? 'border-[#7654C8] bg-[#F1EDFF]/70 shadow-[0_14px_34px_-22px_rgba(118,84,200,0.3)]'
                          : 'border-[#E8E2F5] bg-white hover:border-[#A78BFA] hover:shadow-[0_14px_32px_-24px_rgba(33,27,50,0.18)]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <div
                            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-200 ${
                              isSelected
                                ? 'bg-[#7654C8] text-white'
                                : 'bg-[#F1EDFF] text-[#7654C8] group-hover:bg-[#7654C8] group-hover:text-white'
                            }`}
                          >
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <span className="font-mono text-xs font-semibold tabular-nums text-[#7654C8]">
                            {mod.number}
                          </span>
                        </div>

                        <h4 className="mt-4 text-base font-bold text-[#211B32]">
                          {mod.name}
                        </h4>
                        <p className="mt-1.5 text-xs leading-[1.65] text-[#746E80]">
                          {mod.shortDesc}
                        </p>
                      </div>

                      <p className="mt-4 text-xs font-semibold text-[#7654C8]">
                        {isSelected ? 'Currently selected above' : 'Inspect module'}
                      </p>
                    </button>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}
