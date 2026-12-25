import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import { MEDIA_ASSETS, PROJECT_LINKS } from '../data/pathforgeData';
import { FactualCounter } from './FactualCounter';

const EASE = [0.16, 1, 0.3, 1] as const;

interface HeroSectionProps {
  onWatchDemo: () => void;
}

const HERO_FOUNDATIONS = [
  {
    count: 9,
    title: 'Implemented Modules',
    detail: 'All live inside the PathForge AI workspace',
  },
  {
    count: 4,
    title: 'Core Guidance Pillars',
    detail: 'Academics, career, skills, and preparation',
  },
  {
    count: 4,
    title: 'Modern Tech Layers',
    detail: 'React, Express.js, Firebase, and Gemini API',
  },
  {
    label: 'Open',
    title: 'Independent Navigation',
    detail: 'Open any module whenever you need support',
  },
];

export function HeroSection({ onWatchDemo }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FAF9FF] pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Subtle Nexa-style soft lavender wash behind hero right half */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[540px] w-[640px] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(196,181,253,0.42) 0%, rgba(241,237,255,0.22) 55%, rgba(250,249,255,0) 80%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Ordered Nexa Entrance Sequence */}
          <div className="flex flex-col justify-center lg:col-span-6">
            {/* 1. Project Identity */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.04, ease: EASE }}
              className="text-xs font-semibold tracking-wide text-[#7654C8]"
            >
              PathForge AI · Potential to Readiness
            </motion.p>

            {/* 2. Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
              className="mt-4 text-[clamp(2.25rem,4.1vw,3.65rem)] font-extrabold leading-[1.09] tracking-[-0.025em] text-[#211B32]"
            >
              Your Potential Deserves a{' '}
              <span className="font-serif font-normal italic text-[#7654C8]">
                Clearer Path.
              </span>
            </motion.h1>

            {/* 3. Supporting Description */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EASE }}
              className="mt-5 max-w-[54ch] text-[15.5px] leading-[1.72] text-[#746E80] sm:text-base"
            >
              Discover your strengths, understand your academic progress and explore the
              possibilities ahead with PathForge AI — your journey from potential to
              readiness.
            </motion.p>

            {/* 4. Staggered CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <motion.a
                href="#modules"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.24, ease: EASE }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#7654C8] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_-12px_rgba(118,84,200,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6342B5] hover:shadow-[0_16px_30px_-12px_rgba(118,84,200,0.75)] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8] focus-visible:ring-offset-2"
              >
                <span>Explore PathForge AI</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </motion.a>

              <motion.button
                type="button"
                onClick={onWatchDemo}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.29, ease: EASE }}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E8E2F5] bg-white px-5 py-3 text-sm font-semibold text-[#211B32] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A78BFA] hover:bg-[#F1EDFF] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8] focus-visible:ring-offset-2"
              >
                <Play className="h-3.5 w-3.5 fill-[#7654C8] text-[#7654C8]" aria-hidden="true" />
                <span>Watch Demo</span>
              </motion.button>

              <motion.a
                href={PROJECT_LINKS.liveApp}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.34, ease: EASE }}
                className="inline-flex items-center gap-1.5 px-2.5 py-2.5 text-sm font-semibold text-[#7654C8] underline decoration-[#C4B5FD] underline-offset-4 transition-colors duration-200 hover:text-[#6342B5] hover:decoration-[#7654C8] whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8]"
              >
                <span>Try Live Application</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </div>
          </div>

          {/* 5. Main Hero Image Zooms Smoothly into Position */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: EASE }}
            className="relative flex flex-col justify-center lg:col-span-6"
          >
            <div className="group relative overflow-hidden rounded-2xl border border-[#E8E2F5] bg-[#F1EDFF] shadow-[0_26px_64px_-28px_rgba(33,27,50,0.22)]">
              <img
                src={MEDIA_ASSETS.heroStudent}
                alt="College student studying and planning her academic and career direction on a laptop"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02] lg:h-[430px] lg:aspect-auto"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#211B32]/80 via-[#211B32]/30 to-transparent"
              />
              <div className="absolute inset-x-5 bottom-4 flex flex-wrap items-end justify-between gap-3 text-white">
                <div>
                  <p className="text-xs font-medium text-[#C4B5FD]">
                    Student-Centred Guidance Platform
                  </p>
                  <p className="mt-0.5 text-sm font-semibold">
                    From Academic Clarity to Career Readiness
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-white/90">
                  9 Modules · 1 Workspace
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 6. Supporting Foundation Strip Appears Gently with Factual Counters */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.36, ease: EASE }}
          className="mt-14 grid grid-cols-1 gap-6 border-t border-[#E8E2F5] pt-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {HERO_FOUNDATIONS.map((item) => (
            <div key={item.title} className="space-y-1">
              <p className="font-mono text-xs font-semibold text-[#7654C8]">
                {typeof item.count === 'number' ? (
                  <FactualCounter target={item.count} />
                ) : (
                  item.label
                )}
              </p>
              <p className="text-sm font-bold text-[#211B32]">{item.title}</p>
              <p className="text-xs leading-relaxed text-[#746E80]">{item.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
