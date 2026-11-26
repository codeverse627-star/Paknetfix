import {ArrowUpRight} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {BRAND_ASSETS, CONTACT_INFO} from '../data/paknetfix';
import {MediaFrame} from './MediaFrame';

const COMPANY_FACTS = [
  {label: 'Headquarters', value: 'Karachi, Sindh, Pakistan'},
  {label: 'Availability', value: 'Remote Worldwide'},
  {label: 'Founded', value: '2024'},
  {label: 'Team Structure', value: '2–10 Core Specialists (9 Associated Members)'},
  {label: 'Pricing Model', value: 'Tailored to Scope (Contact for Pricing)'},
  {label: 'Delivery Lead', value: 'Munawar Naimat'},
];

export function AboutLeadership() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="border-b border-[#D4D4D8] bg-[#F8F7F4] py-20 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Leadership Profile & Company Facts */}
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <p className="font-mono text-xs font-bold tracking-wider text-[#B45309] uppercase">
                04 · Leadership & Company Profile
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] text-balance">
                Led by{' '}
                <span className="font-serif italic font-semibold text-[#064E3B]">
                  Munawar Naimat
                </span>
                , Built on Accountability.
              </h2>

              <p className="mt-4 text-sm font-semibold text-[#3F3F46]">
                Founder & Delivery Lead at PaKNetFiX
              </p>

              {/* Verbatim Leadership Statement */}
              <div className="mt-6 rounded-xl border border-[#D4D4D8] bg-white p-6 sm:p-7">
                <p className="text-base sm:text-lg leading-relaxed text-[#0A0A0A] font-medium">
                  “I help organizations align business strategy, digital infrastructure, and growth execution. At PaKNetFiX, our work spans growth strategy, SEO, content and web architecture, digital marketing, AI, automation, and technology-enabled operations.”
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E4E7] pt-4">
                  <span className="text-xs font-semibold text-[#3F3F46]">
                    Direct oversight from initial discovery through handover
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

            {/* Key Company Facts Architectural Grid */}
            <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#D4D4D8] bg-[#D4D4D8] sm:grid-cols-2 lg:grid-cols-3">
              {COMPANY_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="bg-white p-5 transition-colors duration-150 hover:bg-[#F3F6F4]"
                >
                  <p className="font-mono text-[11px] font-bold tracking-wider text-[#B45309] uppercase">
                    {fact.label}
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-[#0A0A0A]">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Brand Emblem & Operational Systems Showcase */}
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            <div className="overflow-hidden rounded-xl border border-[#1E3A2F] bg-gradient-to-br from-[#062E1F] to-[#0B1612] p-6 text-white">
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#F59E0B]/40 bg-[#042417]">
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
                    Official Brand Identity
                  </p>
                  <h3 className="mt-1 text-xl font-bold tracking-tight text-white">
                    PaKNetFiX
                  </h3>
                  <p className="mt-1 text-xs text-[#E4E4E7]">
                    Business Growth Systems · Build Systems, Not Spikes.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1 flex-1">
              <motion.div
                whileHover={prefersReducedMotion ? undefined : {y: -3}}
                transition={{type: 'spring', stiffness: 320, damping: 24}}
                className="overflow-hidden rounded-xl border border-[#D4D4D8] bg-white flex flex-col"
              >
                <div className="aspect-[16/9] bg-[#052E1E] overflow-hidden">
                  <MediaFrame
                    src={BRAND_ASSETS.manualAutomation}
                    alt="Manual tasks cost more than time — automate the repetitive and focus on what grows"
                    fit="cover"
                    className="h-full w-full"
                    fallbackTitle="Workflow Automation"
                    fallbackSubtitle="Automate the repetitive"
                  />
                </div>
                <div className="px-5 py-3.5 border-t border-[#E4E4E7] text-xs font-semibold text-[#27272A] flex items-center justify-between">
                  <span>Operational Efficiency</span>
                  <span className="font-mono text-[#064E3B] font-bold">
                    Manual → Automated
                  </span>
                </div>
              </motion.div>

              <motion.div
                whileHover={prefersReducedMotion ? undefined : {y: -3}}
                transition={{type: 'spring', stiffness: 320, damping: 24}}
                className="overflow-hidden rounded-xl border border-[#D4D4D8] bg-white flex flex-col"
              >
                <div className="aspect-[16/9] bg-[#052E1E] overflow-hidden">
                  <MediaFrame
                    src={BRAND_ASSETS.customerExperience}
                    alt="Consistent customer experience every time — same quality support no matter who answers"
                    fit="cover"
                    className="h-full w-full"
                    fallbackTitle="Consistent Support"
                    fallbackSubtitle="AI & Structured Service"
                  />
                </div>
                <div className="px-5 py-3.5 border-t border-[#E4E4E7] text-xs font-semibold text-[#27272A] flex items-center justify-between">
                  <span>Service Consistency</span>
                  <span className="font-mono text-[#064E3B] font-bold">
                    Clear Answers Every Time
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
