import { CheckCircle2 } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/pathforgeData';
import { FactualCounter } from './FactualCounter';

const ABOUT_HIGHLIGHTS = [
  {
    title: 'Academic Clarity',
    detail: 'Understand attendance, marks, and assignment trends clearly.',
  },
  {
    title: 'Strength Discovery',
    detail: 'Recognize skills you already have and spot missing areas.',
  },
  {
    title: 'Career Exploration',
    detail: 'Compare suitable directions grounded in real student data.',
  },
  {
    title: 'Structured Guidance',
    detail: 'Build steady roadmaps, resumes, and interview readiness.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-[#E8E2F5] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Side: Editorial Project Image (fade-right) */}
          <div data-aos="fade-right" className="relative lg:col-span-6">
            <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8E2F5] bg-[#F1EDFF] shadow-[0_20px_50px_-28px_rgba(33,27,50,0.2)]">
              <div className="flex-1 overflow-hidden">
                <img
                  src={MEDIA_ASSETS.editorialDesk}
                  alt="Two college students reviewing coursework and career milestones together with a laptop and study planner in a bright library"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="shrink-0 border-t border-[#E8E2F5] bg-white/95 px-6 py-4 backdrop-blur-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-[#7654C8]">
                      PathForge AI
                    </p>
                    <p className="text-sm font-bold text-[#211B32]">
                      Potential to Readiness
                    </p>
                  </div>
                  <p className="font-mono text-xs tabular-nums text-[#746E80]">
                    <FactualCounter target={9} /> Implemented Modules
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Heading, Introduction, Mission & 4 Highlights (fade-left) */}
          <div
            data-aos="fade-left"
            data-aos-delay="100"
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-wide text-[#7654C8]">
              About PathForge AI
            </p>
            <h2 className="mt-3 text-[clamp(1.85rem,3vw,2.55rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#211B32]">
              Technology That Helps Students Find Their{' '}
              <span className="font-serif font-normal italic text-[#7654C8]">
                Direction.
              </span>
            </h2>

            <p className="mt-5 text-[15.5px] leading-[1.72] text-[#746E80]">
              PathForge AI is a full-stack, AI-powered education and career guidance
              platform designed to help students understand their academic performance,
              identify strengths and weaknesses, explore suitable career paths and build
              structured roadmaps towards their professional goals.
            </p>

            <div className="mt-5 rounded-xl border border-[#E8E2F5] bg-[#F1EDFF]/65 p-5">
              <p className="text-xs font-semibold text-[#7654C8]">Our Mission</p>
              <p className="mt-1.5 text-sm leading-[1.68] text-[#211B32]">
                To help students understand their potential and move towards professional
                readiness through academic understanding, career exploration and
                structured guidance.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ABOUT_HIGHLIGHTS.map((item, idx) => (
                <div
                  key={item.title}
                  data-aos="fade-up"
                  data-aos-delay={String((idx + 1) * 100)}
                  className="flex items-start gap-2.5"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7654C8]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#211B32]">{item.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#746E80]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
