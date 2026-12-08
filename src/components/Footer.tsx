import {ArrowUpRight, MessageSquare} from 'lucide-react';
import {BRAND_ASSETS, CONTACT_INFO} from '../data/paknetfix';
import {MediaFrame} from './MediaFrame';

export function Footer() {
  return (
    <>
      <footer className="border-t border-[#1E3A2F] bg-[#0B120F] text-[#F8F7F4]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 overflow-hidden rounded-lg border border-[#F59E0B]/40 bg-[#052E1E] shrink-0">
                  <MediaFrame
                    src={BRAND_ASSETS.logo}
                    alt="PaKNetFiX logo"
                    fit="contain"
                    className="h-full w-full"
                    fallbackTitle="PNF"
                    fallbackSubtitle=""
                  />
                </div>
                <div>
                  <p className="text-base font-bold tracking-tight text-white">
                    PaKNetFiX | Build Systems, Not Spikes.
                  </p>
                  <p className="text-xs text-[#D4D4D8]">
                    Karachi, Sindh, Pakistan · Remote Worldwide
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E4E4E7]">
                Specialist-led digital infrastructure, search visibility, custom software, and AI workflow automation engineered for long-term business clarity.
              </p>
            </div>

            {/* Navigation Column */}
            <div className="md:col-span-3">
              <p className="font-mono text-xs font-bold tracking-wider text-[#F59E0B] uppercase">
                Navigation
              </p>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#E4E4E7]">
                <li>
                  <a href="#services" className="hover:text-[#F59E0B] transition-colors">
                    Core Services
                  </a>
                </li>
                <li>
                  <a href="#how-we-work" className="hover:text-[#F59E0B] transition-colors">
                    How We Work
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#F59E0B] transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-[#F59E0B] transition-colors">
                    Client Reviews
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#F59E0B] transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Direct Links Column */}
            <div className="md:col-span-4">
              <p className="font-mono text-xs font-bold tracking-wider text-[#F59E0B] uppercase">
                Connect
              </p>
              <ul className="mt-4 space-y-3 text-sm font-medium text-[#E4E4E7]">
                <li>
                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#F59E0B] transition-colors"
                  >
                    <MessageSquare className="h-4 w-4 text-[#34D399]" />
                    <span className="font-mono tabular-nums">
                      {CONTACT_INFO.phoneDisplay}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#F59E0B]" />
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#F59E0B] transition-colors"
                  >
                    <span>LinkedIn · PaKNetFiX</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#F59E0B]" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#D4D4D8] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 PaKNetFiX. All rights reserved.</p>
            <p>Founded 2024 · Led by Munawar Naimat</p>
          </div>
        </div>
      </footer>

      {/* Compact Non-Intrusive Floating WhatsApp Quick-Connect */}
      <a
        href={`${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(
          'Hello PaKNetFiX, I would like to discuss a project.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (+92 333 3677021)"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/40 bg-[#064E3B] px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:bg-[#0F5132]"
      >
        <MessageSquare className="h-4 w-4 shrink-0 text-[#F59E0B]" />
        <span className="hidden sm:inline whitespace-nowrap">
          WhatsApp · {CONTACT_INFO.phoneDisplay}
        </span>
      </a>
    </>
  );
}
