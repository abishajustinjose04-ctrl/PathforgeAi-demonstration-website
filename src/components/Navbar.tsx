import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROJECT_LINKS } from '../data/pathforgeData';

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -58% 0px', threshold: [0.05, 0.2, 0.45] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#E8E2F5] bg-white/95 shadow-[0_8px_28px_-18px_rgba(33,27,50,0.18)] backdrop-blur-md'
            : 'border-b border-transparent bg-[#FAF9FF]/90 backdrop-blur-sm'
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 transition-[height] duration-300 ${
            scrolled ? 'h-16' : 'h-[72px]'
          }`}
        >
          {/* Brand Wordmark */}
          <a
            href="#home"
            className="text-lg font-extrabold tracking-tight text-[#211B32] whitespace-nowrap shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8] focus-visible:ring-offset-2"
          >
            PathForge <span className="text-[#7654C8]">AI</span>
          </a>

          {/* Desktop Navigation — All 10 Nexa-aligned items */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-4 xl:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8] ${
                    isActive ? 'text-[#7654C8]' : 'text-[#211B32]/80 hover:text-[#7654C8]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nexa-nav-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#7654C8]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Primary Action & Responsive Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={PROJECT_LINKS.liveApp}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-lg bg-[#7654C8] px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#6342B5] whitespace-nowrap shrink-0 sm:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8] focus-visible:ring-offset-2"
            >
              <span>Live App</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8E2F5] bg-white text-[#211B32] transition-colors hover:border-[#A78BFA] hover:bg-[#F1EDFF] xl:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end xl:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-[#211B32]/30 backdrop-blur-[2px]"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex h-full w-full max-w-xs flex-col justify-between border-l border-[#E8E2F5] bg-white p-6 shadow-2xl"
            >
              <div className="flex flex-col min-h-0">
                <div className="flex items-center justify-between border-b border-[#E8E2F5] pb-4">
                  <span className="text-base font-extrabold tracking-tight text-[#211B32]">
                    PathForge <span className="text-[#7654C8]">AI</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8E2F5] bg-[#FAF9FF] text-[#211B32] transition-colors hover:bg-[#F1EDFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8]"
                  >
                    <X className="h-4.5 w-4.5" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile Navigation" className="mt-4 flex-1 overflow-y-auto pr-1 space-y-1">
                  {NAV_ITEMS.map((item, idx) => {
                    const isActive = activeId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#F1EDFF] text-[#7654C8]'
                            : 'text-[#211B32]/85 hover:bg-[#FAF9FF] hover:text-[#7654C8]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-[11px] tabular-nums text-[#746E80]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="mt-4 space-y-2.5 border-t border-[#E8E2F5] pt-4">
                <a
                  href={PROJECT_LINKS.liveApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#7654C8] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6342B5]"
                >
                  <span>Try Live Application</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROJECT_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#E8E2F5] bg-[#FAF9FF] px-4 py-2.5 text-sm font-medium text-[#211B32] transition-colors hover:bg-[#F1EDFF]"
                >
                  <span>View GitHub Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
