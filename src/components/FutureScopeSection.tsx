import { FUTURE_SCOPE_ITEMS } from '../data/pathforgeData';
import { FactualCounter } from './FactualCounter';

export function FutureScopeSection() {
  return (
    <section
      id="future-scope"
      className="border-t border-[#E8E2F5] bg-[#FAF9FF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Column */}
          <div data-aos="fade-right" className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-semibold tracking-wide text-[#7654C8]">
                Future Scope · Planned Enhancements
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.1vw,2.65rem)] font-extrabold leading-[1.13] tracking-[-0.02em] text-[#211B32]">
                The Journey{' '}
                <span className="font-serif font-normal italic text-[#7654C8]">
                  Continues.
                </span>
              </h2>
              <p className="mt-4 max-w-[46ch] text-[15.5px] leading-[1.72] text-[#746E80]">
                All nine modules presented earlier are implemented today. The five
                enhancements listed here are planned next steps for future iterations—not
                features currently active in the application.
              </p>

              <div className="mt-7 rounded-2xl border border-[#E8E2F5] bg-white p-5">
                <p className="font-mono text-xs font-medium text-[#7654C8]">
                  <FactualCounter target={5} /> Planned Directions
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#746E80]">
                  Focused on richer live interview practice, spoken responses, broader
                  language access, and everyday usability refinements.
                </p>
              </div>
            </div>
          </div>

          {/* Right Numbered Timeline */}
          <div className="lg:col-span-7">
            <ol className="relative space-y-6">
              {FUTURE_SCOPE_ITEMS.map((item, idx) => (
                <li
                  key={item.number}
                  data-aos="fade-up"
                  data-aos-delay={String(Math.min((idx + 1) * 100, 400))}
                  className="relative flex gap-5"
                >
                  {/* Numbered node + vertical connector */}
                  <div className="flex flex-col items-center">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C4B5FD] bg-[#F1EDFF] font-mono text-xs font-semibold tabular-nums text-[#7654C8]">
                      {item.number}
                    </div>
                    {idx < FUTURE_SCOPE_ITEMS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="mt-2 w-[2px] flex-1 bg-[#E8E2F5]"
                      />
                    )}
                  </div>

                  {/* Card content */}
                  <div className="flex-1 rounded-2xl border border-[#E8E2F5] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A78BFA] hover:shadow-[0_14px_30px_-22px_rgba(118,84,200,0.22)]">
                    <p className="text-xs font-medium text-[#7654C8]">
                      Planned Future Enhancement
                    </p>
                    <h3 className="mt-1.5 text-base font-bold text-[#211B32] sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.68] text-[#746E80]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
