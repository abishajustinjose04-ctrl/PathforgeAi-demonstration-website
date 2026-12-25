import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  GitBranch,
  Globe,
  Mail,
  User,
} from 'lucide-react';
import { NAV_ITEMS, PROJECT_LINKS } from '../data/pathforgeData';

export function ContactAndFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROJECT_LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Contact Section — Nexa Agency Style */}
      <section
        id="contact"
        className="border-t border-[#E8E2F5] bg-gradient-to-b from-white to-[#F1EDFF]/75 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div data-aos="fade-down" className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wide text-[#7654C8]">
              Contact &amp; Project Links
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.4vw,2.8rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#211B32]">
              Let&apos;s{' '}
              <span className="font-serif font-normal italic text-[#7654C8]">
                Connect.
              </span>
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.72] text-[#746E80]">
              Have questions about PathForge AI or want to explore the project? Feel free
              to connect.
            </p>
          </div>

          {/* Direct Email CTA + 3 Project Resource Cards */}
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            {/* Primary Email Invitation Card */}
            <div
              data-aos="fade-right"
              data-aos-delay="100"
              className="flex flex-col justify-between rounded-2xl border border-[#E8E2F5] bg-white p-8 shadow-[0_18px_44px_-28px_rgba(118,84,200,0.28)] lg:col-span-6"
            >
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#7654C8] text-white">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#211B32]">
                  Send an Enquiry by Email
                </h3>
                <p className="mt-2 text-sm leading-[1.7] text-[#746E80]">
                  Whether you are a student sharing feedback, an educator reviewing the
                  project, or a developer curious about the implementation, reach out
                  directly anytime.
                </p>
                <p className="mt-4 font-mono text-sm font-medium text-[#7654C8] break-all">
                  {PROJECT_LINKS.email}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROJECT_LINKS.email}?subject=PathForge%20AI%20Enquiry`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#7654C8] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6342B5] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8] focus-visible:ring-offset-2"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Me</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E8E2F5] bg-[#FAF9FF] px-4.5 py-3 text-sm font-semibold text-[#211B32] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A78BFA] hover:bg-[#F1EDFF] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7654C8]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#2F6F4E]" aria-hidden="true" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#7654C8]" aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Column: Live Application, GitHub Repository, Developer Portfolio */}
            <div className="grid gap-4 lg:col-span-6">
              <a
                href={PROJECT_LINKS.liveApp}
                target="_blank"
                rel="noopener noreferrer"
                data-aos="fade-up"
                data-aos-delay="100"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[#E8E2F5] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A78BFA] hover:shadow-[0_14px_30px_-22px_rgba(118,84,200,0.28)]"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F1EDFF] text-[#7654C8] transition-colors group-hover:bg-[#7654C8] group-hover:text-white">
                    <Globe className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#211B32]">
                      Try Live Application
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-[#746E80]">
                      https://pathforge-ai-2uxf.onrender.com/
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-[#7654C8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROJECT_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                data-aos="fade-up"
                data-aos-delay="200"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[#E8E2F5] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A78BFA] hover:shadow-[0_14px_30px_-22px_rgba(118,84,200,0.28)]"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F1EDFF] text-[#7654C8] transition-colors group-hover:bg-[#7654C8] group-hover:text-white">
                    <GitBranch className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#211B32]">
                      Explore GitHub
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-[#746E80]">
                      github.com/abishajustinjose04-ctrl/PathForge-AI
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-[#7654C8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROJECT_LINKS.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                data-aos="fade-up"
                data-aos-delay="300"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[#E8E2F5] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A78BFA] hover:shadow-[0_14px_30px_-22px_rgba(118,84,200,0.28)]"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F1EDFF] text-[#7654C8] transition-colors group-hover:bg-[#7654C8] group-hover:text-white">
                    <User className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#211B32]">
                      Explore My Portfolio
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-[#746E80]">
                      https://abisha-portfolio-woad.vercel.app/
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-[#7654C8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Nexa-Inspired Footer */}
      <footer className="border-t border-[#E8E2F5] bg-[#211B32] py-14 text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand & Tagline */}
            <div className="md:col-span-5">
              <a
                href="#home"
                className="text-xl font-extrabold tracking-tight text-white"
              >
                PathForge <span className="text-[#C4B5FD]">AI</span>
              </a>
              <p className="mt-1 font-serif text-sm italic text-[#C4B5FD]">
                Potential to Readiness
              </p>
              <p className="mt-3 max-w-sm text-xs leading-[1.7] text-white/75">
                An AI-powered education and career guidance platform helping students
                understand academic performance, discover strengths, explore careers,
                and prepare with structured direction.
              </p>
            </div>

            {/* Quick Navigation */}
            <div className="md:col-span-4">
              <p className="text-xs font-bold tracking-wide text-[#C4B5FD]">
                Quick Navigation
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-white/80">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="transition-colors hover:text-[#C4B5FD]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#faq" className="transition-colors hover:text-[#C4B5FD]">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Project & Contact Links */}
            <div className="md:col-span-3">
              <p className="text-xs font-bold tracking-wide text-[#C4B5FD]">
                Explore &amp; Connect
              </p>
              <ul className="mt-4 space-y-2.5 text-xs text-white/80">
                <li>
                  <a
                    href={PROJECT_LINKS.liveApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#C4B5FD]"
                  >
                    <span>Live Application</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROJECT_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#C4B5FD]"
                  >
                    <span>GitHub Repository</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROJECT_LINKS.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#C4B5FD]"
                  >
                    <span>Developer Portfolio</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROJECT_LINKS.email}`}
                    className="transition-colors hover:text-[#C4B5FD] break-all"
                  >
                    {PROJECT_LINKS.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} PathForge AI. Created by Abisha J.</p>
            <p>PATHFORGE AI · POTENTIAL TO READINESS</p>
          </div>
        </div>
      </footer>
    </>
  );
}
