import {
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Compass,
  FileText,
  GraduationCap,
  HelpCircle,
  Layers,
  MessageSquare,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  SOLUTION_GROUPS,
  STUDENT_CHALLENGES,
  type SolutionGroup,
} from '../data/pathforgeData';
import { FactualCounter } from './FactualCounter';

const CHALLENGE_ICONS = [
  BarChart3,
  Award,
  Compass,
  Target,
  Layers,
  FileText,
  GraduationCap,
  MessageSquare,
];

const SOLUTION_ICONS: Record<SolutionGroup['iconKey'], typeof BarChart3> = {
  academic: TrendingUp,
  career: Compass,
  skills: BookOpen,
  preparation: Briefcase,
};

export function ChallengesAndSolutions() {
  return (
    <section
      id="challenges"
      className="border-t border-[#E8E2F5] bg-[#FAF9FF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <div data-aos="fade-up" className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-[#7654C8]">
            Challenges &amp; Solutions
          </p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.2vw,2.65rem)] font-extrabold leading-[1.13] tracking-[-0.02em] text-[#211B32]">
            Understanding the Challenges.{' '}
            <span className="font-serif font-normal italic text-[#7654C8]">
              Creating Better Directions.
            </span>
          </h2>
          <p className="mt-4 max-w-[62ch] text-[15.5px] leading-[1.72] text-[#746E80]">
            Students rarely struggle because of a lack of effort—they struggle when
            academic records, career choices, and preparation tools are scattered.
            PathForge AI addresses eight everyday student challenges through four clear
            guidance pillars.
          </p>
        </div>

        {/* Part 1: 8 Everyday Student Challenges */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div data-aos="fade-right" className="lg:col-span-4">
            <div className="rounded-2xl border border-[#E8E2F5] bg-white p-6 shadow-[0_14px_34px_-24px_rgba(33,27,50,0.16)] lg:sticky lg:top-24">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1EDFF] text-[#7654C8]">
                <HelpCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#211B32]">
                Eight Hurdles Students Face
              </h3>
              <p className="mt-2 text-sm leading-[1.68] text-[#746E80]">
                From decoding first-year marks to preparing calmly for resumes,
                admissions, and interviews, these eight gaps slow student momentum.
              </p>
              <div className="mt-5 border-t border-[#E8E2F5] pt-4 text-xs text-[#746E80]">
                <span className="font-mono font-medium text-[#7654C8]">
                  <FactualCounter target={8} /> Challenges
                </span>
                <span className="mx-1.5" aria-hidden="true">
                  ·
                </span>
                <span>
                  Answered by <FactualCounter target={4} /> Pillars
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-x-8 divide-y divide-[#E8E2F5] border-y border-[#E8E2F5] sm:grid-cols-2 sm:divide-y-0">
              {STUDENT_CHALLENGES.map((item, idx) => {
                const Icon = CHALLENGE_ICONS[idx % CHALLENGE_ICONS.length];
                const delay = String(((idx % 4) + 1) * 100);
                return (
                  <div
                    key={item.number}
                    data-aos="fade-up"
                    data-aos-delay={delay}
                    className={`group flex items-start gap-3.5 py-5 transition-colors duration-200 hover:bg-[#F1EDFF]/45 sm:px-3 ${
                      idx < STUDENT_CHALLENGES.length - 2
                        ? 'sm:border-b sm:border-[#E8E2F5]'
                        : ''
                    }`}
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E8E2F5] bg-white text-[#7654C8] transition-colors duration-200 group-hover:border-[#A78BFA] group-hover:bg-[#F1EDFF]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-medium tabular-nums text-[#7654C8]">
                          {item.number}
                        </span>
                        <h4 className="text-sm font-bold text-[#211B32]">
                          {item.title}
                        </h4>
                      </div>
                      <p className="mt-1 text-xs leading-[1.65] text-[#746E80]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Part 2: Four Major Solution Groups */}
        <div className="mt-16 border-t border-[#E8E2F5] pt-14">
          <div
            data-aos="fade-up"
            className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
          >
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#7654C8]">
                How PathForge AI Responds
              </p>
              <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#211B32]">
                Four Core Solution Pillars
              </h3>
            </div>
            <p className="text-xs text-[#746E80]">
              Structured guidance connecting everyday coursework to readiness
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SOLUTION_GROUPS.map((group, idx) => {
              const Icon = SOLUTION_ICONS[group.iconKey];
              const isHighlighted = idx === 0 || idx === 3;
              const delay = String(((idx % 2) + 1) * 100);
              return (
                <article
                  key={group.number}
                  data-aos="fade-up"
                  data-aos-delay={delay}
                  className={`group flex flex-col justify-between rounded-2xl border p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A78BFA] hover:shadow-[0_18px_38px_-22px_rgba(118,84,200,0.28)] ${
                    isHighlighted
                      ? 'border-[#E8E2F5] bg-white'
                      : 'border-[#E8E2F5] bg-[#F1EDFF]/55'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#7654C8] text-white shadow-sm shadow-[#7654C8]/25 transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-medium tabular-nums text-[#7654C8]">
                        {group.number}
                      </span>
                    </div>

                    <h4 className="mt-5 text-lg font-bold text-[#211B32]">
                      {group.title}
                    </h4>
                    <p className="mt-2 text-sm leading-[1.7] text-[#746E80]">
                      {group.description}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-[#E8E2F5] pt-3.5 text-xs font-medium text-[#7654C8]">
                    {group.modules}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
