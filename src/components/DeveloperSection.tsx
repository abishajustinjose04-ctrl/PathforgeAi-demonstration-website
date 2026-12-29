import { ArrowUpRight, Code2, GitBranch, GraduationCap, Linkedin } from 'lucide-react';
import { PROJECT_LINKS } from '../data/pathforgeData';

const DEVELOPER_INTERESTS = [
  'Full-Stack Development',
  'Backend Systems',
  'Interactive Web Applications',
  'Java Programming',
];

export function DeveloperSection() {
  return (
    <section
      id="developer"
      className="border-t border-[#E8E2F5] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div data-aos="fade-up" className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#7654C8]">
            Creator &amp; Developer
          </p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.1vw,2.65rem)] font-extrabold leading-[1.13] tracking-[-0.02em] text-[#211B32]">
            Meet the Developer Behind{' '}
            <span className="font-serif font-normal italic text-[#7654C8]">
              PathForge AI.
            </span>
          </h2>
        </div>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Nexa-style Profile Card */}
          <div
            data-aos="fade-right"
            data-aos-delay="100"
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E8E2F5] bg-gradient-to-br from-[#F1EDFF] via-[#FAF9FF] to-white p-8 shadow-[0_20px_50px_-30px_rgba(118,84,200,0.28)] lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#7654C8] font-serif text-3xl italic text-white shadow-md shadow-[#7654C8]/25 transition-transform duration-300 group-hover:scale-105">
                  AJ
                </div>
                <span className="font-mono text-xs font-medium tabular-nums text-[#7654C8]">
                  Creator · PathForge AI
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-[#211B32]">
                Abisha J.
              </h3>
              <p className="mt-1 text-sm font-medium text-[#7654C8]">
                Computer Science Engineering Student
              </p>

              <div className="mt-5 space-y-2.5 border-t border-[#E8E2F5] pt-5 text-xs text-[#746E80]">
                <div className="flex items-start gap-2.5">
                  <GraduationCap
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7654C8]"
                    aria-hidden="true"
                  />
                  <span>
                    St. Xavier&apos;s Catholic College of Engineering · Class of 2028 ·
                    Kanyakumari, India
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Code2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7654C8]"
                    aria-hidden="true"
                  />
                  <span>React, TypeScript, Express.js, Firebase, Java</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3 border-t border-[#E8E2F5] pt-5">
              <a
                href={PROJECT_LINKS.githubProfile}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abisha J. GitHub Profile"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8E2F5] bg-white px-3.5 py-2 text-xs font-semibold text-[#211B32] transition-colors hover:border-[#A78BFA] hover:bg-[#F1EDFF]"
              >
                <GitBranch className="h-3.5 w-3.5 text-[#7654C8]" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROJECT_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abisha J. LinkedIn Profile"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8E2F5] bg-white px-3.5 py-2 text-xs font-semibold text-[#211B32] transition-colors hover:border-[#A78BFA] hover:bg-[#F1EDFF]"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#7654C8]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Developer Story, Motivation & CTA */}
          <div
            data-aos="fade-left"
            data-aos-delay="150"
            className="flex flex-col justify-center rounded-2xl border border-[#E8E2F5] bg-[#FAF9FF] p-8 lg:col-span-7"
          >
            <h3 className="text-xl font-bold text-[#211B32]">
              Building Practical Tools for Student Clarity
            </h3>
            <p className="mt-4 text-[15px] leading-[1.75] text-[#746E80]">
              Abisha J. is a Computer Science Engineering student (Class of 2028) at St.
              Xavier&apos;s Catholic College of Engineering in Kanyakumari, India. Her
              technical focus centers on full-stack development, backend systems,
              interactive web applications, and Java, developed through coursework,
              hackathons, and independent software building.
            </p>
            <p className="mt-4 text-[15px] leading-[1.75] text-[#746E80]">
              PathForge AI was created to solve a common student experience: instead of
              guessing across separate mark sheets, career blogs, resume drafts, and
              interview notes, students deserve one calm workspace that connects daily
              academic progress with thoughtful career readiness.
            </p>

            {/* Technical Focus Grid */}
            <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[#E8E2F5] pt-5 sm:grid-cols-2">
              {DEVELOPER_INTERESTS.map((area) => (
                <p key={area} className="text-xs font-semibold text-[#211B32]">
                  <span className="mr-2 font-mono text-[#7654C8]" aria-hidden="true">
                    ·
                  </span>
                  {area}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={PROJECT_LINKS.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#7654C8] px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-[#7654C8]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6342B5] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8] focus-visible:ring-offset-2"
              >
                <span>Explore My Portfolio</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROJECT_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#7654C8] underline decoration-[#C4B5FD] underline-offset-4 transition-colors hover:text-[#6342B5]"
              >
                Inspect PathForge AI Repository
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
