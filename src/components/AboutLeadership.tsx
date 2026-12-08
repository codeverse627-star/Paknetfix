import {ArrowUpRight} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {BRAND_ASSETS, CONTACT_INFO} from '../data/paknetfix';
import {MediaFrame} from './MediaFrame';

const COMPANY_FACTS = [
  {label: 'Location', value: 'Karachi, Sindh · Remote Worldwide'},
  {label: 'Founded', value: '2024'},
  {label: 'Team', value: '2–10 Core Specialists'},
  {label: 'Pricing', value: 'Tailored to Scope'},
];

export function AboutLeadership() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="border-b border-[#D4D4D8] bg-[#F8F7F4] py-20 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Founder Profile & Facts */}
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <p className="font-mono text-xs font-bold tracking-wider text-[#B45309] uppercase">
                03 · Leadership
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] text-balance">
                Led by{' '}
                <span className="font-serif italic font-semibold text-[#064E3B]">
                  Munawar Naimat
                </span>
                , Built on Accountability.
              </h2>

              <div className="mt-6 rounded-xl border border-[#D4D4D8] bg-white p-6">
                <p className="text-base leading-relaxed text-[#0A0A0A] font-medium">
                  “I help organizations align business strategy, digital infrastructure, and growth execution across web architecture, SEO, AI, and technology-enabled operations.”
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E4E7] pt-4">
                  <span className="text-xs font-semibold text-[#3F3F46]">
                    Founder & Delivery Lead · PaKNetFiX
                  </span>
                  <a
                    href={CONTACT_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064E3B] hover:text-[#B45309] whitespace-nowrap transition-colors"
                  >
                    <span>PaKNetFiX on LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#D4D4D8] bg-[#D4D4D8] sm:grid-cols-4">
              {COMPANY_FACTS.map((fact) => (
                <div key={fact.label} className="bg-white p-4">
                  <p className="font-mono text-[11px] font-bold tracking-wider text-[#B45309] uppercase">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-bold text-[#0A0A0A]">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Official Brand Emblem + Visual */}
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            <div className="overflow-hidden rounded-xl border border-[#1E3A2F] bg-gradient-to-br from-[#062E1F] to-[#0B1612] p-5 text-white">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#F59E0B]/40 bg-[#042417]">
                  <MediaFrame
                    src={BRAND_ASSETS.logo}
                    alt="PaKNetFiX official brand emblem"
                    fit="contain"
                    className="h-full w-full"
                    fallbackTitle="PaKNetFiX"
                    fallbackSubtitle="Logo"
                  />
                </div>
                <div>
                  <p className="font-mono text-[11px] font-bold tracking-wider text-[#F59E0B] uppercase">
                    PaKNetFiX
                  </p>
                  <p className="mt-0.5 text-base font-bold text-white">
                    Build Systems, Not Spikes.
                  </p>
                  <p className="mt-0.5 text-xs text-[#D4D4D8]">
                    Specialist-Led Digital Infrastructure
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#D4D4D8] bg-white">
              <div className="aspect-[16/9] bg-[#052E1E] overflow-hidden">
                <MediaFrame
                  src={BRAND_ASSETS.customerExperience}
                  alt="Consistent customer experience every time — structured systems and AI assistance"
                  fit="cover"
                  className="h-full w-full"
                  fallbackTitle="Consistent Support"
                  fallbackSubtitle="Structured Systems"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
