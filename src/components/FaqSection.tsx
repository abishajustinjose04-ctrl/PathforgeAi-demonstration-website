import { useEffect, useState } from 'react';
import AOS from 'aos';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/pathforgeData';

const EASE = [0.16, 1, 0.3, 1] as const;

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      AOS.refresh();
    }, 260);
    return () => window.clearTimeout(timer);
  }, [openId]);

  return (
    <section
      id="faq"
      className="border-t border-[#E8E2F5] bg-[#FAF9FF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Intro Column */}
          <div data-aos="fade-right" className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-semibold tracking-wide text-[#7654C8]">
                Common Questions
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.1vw,2.65rem)] font-extrabold leading-[1.13] tracking-[-0.02em] text-[#211B32]">
                Frequently Asked{' '}
                <span className="font-serif font-normal italic text-[#7654C8]">
                  Questions.
                </span>
              </h2>
              <p className="mt-4 max-w-[44ch] text-[15.5px] leading-[1.72] text-[#746E80]">
                Clear answers about who PathForge AI is built for, how the nine
                modules work, and what technologies power the platform.
              </p>
            </div>
          </div>

          {/* Right Nexa Accordion */}
          <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-7">
            <div className="space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const buttonId = `faq-button-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                      isOpen
                        ? 'border-[#A78BFA] bg-white shadow-[0_14px_34px_-24px_rgba(118,84,200,0.28)]'
                        : 'border-[#E8E2F5] bg-white hover:border-[#C4B5FD]'
                    }`}
                  >
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(item.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7654C8]"
                    >
                      <div className="flex items-baseline gap-3.5 min-w-0">
                        <span className="font-mono text-xs font-medium tabular-nums text-[#7654C8]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-sm font-bold text-[#211B32] sm:text-base">
                          {item.question}
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                          isOpen
                            ? 'bg-[#7654C8] text-white'
                            : 'bg-[#F1EDFF] text-[#7654C8]'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#E8E2F5]/80 px-6 pb-5 pt-4 pl-14 text-sm leading-[1.72] text-[#746E80]">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
