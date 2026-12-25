import { ArrowRight } from 'lucide-react';
import { TECHNOLOGY_GROUPS, type TechGroup } from '../data/pathforgeData';

type TechId = TechGroup['technologies'][number]['id'];

function TechLogo({ id }: { id: TechId }) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#7654C8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#7654C8" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#7654C8"
            strokeWidth="1.5"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#7654C8"
            strokeWidth="1.5"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#7654C8" />
          <path
            d="M6.8 11.2h4.6M9.1 11.2v6.6M17.2 12.1c-.4-.5-1.1-.8-1.9-.8-1.1 0-1.9.6-1.9 1.5 0 1 .8 1.4 2 1.7 1.2.3 2 .7 2 1.8 0 1-.9 1.7-2.2 1.7-1 0-1.8-.3-2.3-1"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35C13.38 10.85 14.52 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35C8.38 16.85 9.52 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12Z"
            fill="#7654C8"
          />
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <rect x="2.5" y="4.5" width="19" height="15" rx="3" stroke="#7654C8" strokeWidth="1.6" />
          <path
            d="M6.5 9.5h4.2M6.5 12h3.4M6.5 14.5h4.2M13.5 9.5l4 5M17.5 9.5l-4 5"
            stroke="#7654C8"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M6.2 17.5 8.1 4.8c.1-.7 1-.9 1.4-.3l2.6 4.4 2.4-2.3c.5-.5 1.3-.2 1.4.4l2 10.5-5.9 3.3-5.8-3.3Z"
            stroke="#7654C8"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="m6.2 17.5 5.9-8.6" stroke="#A78BFA" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M12 3c.7 4.6 4.4 8.3 9 9-4.6.7-8.3 4.4-9 9-.7-4.6-4.4-8.3-9-9 4.6-.7 8.3-4.4 9-9Z"
            fill="#7654C8"
          />
        </svg>
      );
  }
}

export function TechStackSection() {
  return (
    <section
      id="technology"
      className="border-t border-[#E8E2F5] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div data-aos="fade-up" className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#7654C8]">
            Technology Stack
          </p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.1vw,2.65rem)] font-extrabold leading-[1.13] tracking-[-0.02em] text-[#211B32]">
            Built with Modern{' '}
            <span className="font-serif font-normal italic text-[#7654C8]">
              Technologies.
            </span>
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.72] text-[#746E80]">
            PathForge AI runs on a focused, full-stack web architecture connecting a
            responsive frontend with an Express backend, Firebase data services, and
            Google&apos;s Gemini API.
          </p>
        </div>

        {/* Structured Technology Groups */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {TECHNOLOGY_GROUPS.map((group, groupIdx) => {
            const isFrontend = group.category === 'Frontend';
            return (
              <div
                key={group.category}
                data-aos="fade-up"
                data-aos-delay={String(Math.min((groupIdx + 1) * 100, 400))}
                className={`rounded-2xl border border-[#E8E2F5] bg-[#FAF9FF] p-6 sm:p-7 ${
                  isFrontend ? 'lg:col-span-12' : 'lg:col-span-4'
                }`}
              >
                <div className="flex flex-col justify-between gap-2 border-b border-[#E8E2F5] pb-4 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-base font-bold text-[#211B32]">
                      {group.category}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#746E80]">{group.subtitle}</p>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#7654C8]">
                    {String(groupIdx + 1).padStart(2, '0')}
                  </span>
                </div>

                <div
                  className={`mt-5 grid gap-4 ${
                    isFrontend ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1'
                  }`}
                >
                  {group.technologies.map((tech) => (
                    <div
                      key={tech.id}
                      className="group rounded-xl border border-[#E8E2F5] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A78BFA] hover:shadow-[0_14px_30px_-20px_rgba(118,84,200,0.28)]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F1EDFF] transition-transform duration-200 group-hover:scale-105">
                          <TechLogo id={tech.id} />
                        </div>
                        <h4 className="text-sm font-bold text-[#211B32]">
                          {tech.name}
                        </h4>
                      </div>
                      <p className="mt-3 text-xs leading-[1.68] text-[#746E80]">
                        {tech.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Stack Connection Bar */}
        <div
          data-aos="fade-up"
          data-aos-delay="150"
          className="mt-8 flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#E8E2F5] bg-[#F1EDFF]/55 px-5 py-4 text-xs font-semibold text-[#211B32] sm:flex-row sm:flex-wrap sm:gap-4"
        >
          <span className="text-[#746E80]">Architecture Flow:</span>
          <span className="text-[#7654C8]">React · TypeScript · Tailwind CSS</span>
          <ArrowRight className="h-3.5 w-3.5 rotate-90 text-[#A78BFA] sm:rotate-0" aria-hidden="true" />
          <span>Express.js</span>
          <ArrowRight className="h-3.5 w-3.5 rotate-90 text-[#A78BFA] sm:rotate-0" aria-hidden="true" />
          <span>Firebase</span>
          <span className="text-[#A78BFA]" aria-hidden="true">
            +
          </span>
          <span className="text-[#7654C8]">Google Gemini API</span>
        </div>
      </div>
    </section>
  );
}
