import {ArrowUpRight, MessageSquare} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {CONTACT_INFO, PHILOSOPHY_PILLARS} from '../data/paknetfix';
import {MagneticButton} from './MagneticButton';
import {SystemDiagram} from './SystemDiagram';

interface HeroProps {
  onStartProblem: () => void;
}

export function Hero({onStartProblem}: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  const maskedReveal = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: {y: '100%', opacity: 0},
          animate: {y: '0%', opacity: 1},
          transition: {duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const},
        };

  return (
    <section className="border-b border-[#D4D4D8] bg-[#F8F7F4]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20">
        {/* Clean Unboxed Kicker Metadata */}
        <motion.div
          initial={prefersReducedMotion ? false : {opacity: 0, y: 10}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold text-[#27272A]"
        >
          <span className="font-mono tabular-nums text-[#064E3B] font-bold">
            5.0 ★ Verified Client Rating
          </span>
          <span aria-hidden="true" className="text-[#A1A1AA]">·</span>
          <span>Digital Systems & Growth Partner</span>
          <span aria-hidden="true" className="text-[#A1A1AA]">·</span>
          <span>Karachi & Available Remote Worldwide</span>
        </motion.div>

        {/* Asymmetric Split Grid */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h1 className="text-[clamp(2.5rem,4.6vw,4.25rem)] font-bold leading-[1.05] tracking-tight text-[#0A0A0A] text-balance">
                <span className="block overflow-hidden">
                  <motion.span className="block" {...maskedReveal(0.05)}>
                    Build Systems,
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    className="block font-serif italic font-semibold text-[#064E3B]"
                    {...maskedReveal(0.18)}
                  >
                    Not Spikes.
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={prefersReducedMotion ? false : {opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.45, delay: 0.25, ease: [0.16, 1, 0.3, 1]}}
                className="mt-5 text-base sm:text-lg font-semibold text-[#0A0A0A] max-w-xl"
              >
                Aligning Business Strategy, Digital Infrastructure & Growth Execution.
              </motion.p>

              <motion.p
                initial={prefersReducedMotion ? false : {opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.45, delay: 0.32, ease: [0.16, 1, 0.3, 1]}}
                className="mt-4 text-base leading-relaxed text-[#27272A] max-w-xl"
              >
                We help small and medium-sized businesses connect their websites, online visibility, and business workflows to attract relevant customers, capture enquiries, manage follow-ups, and reduce repetitive work.
              </motion.p>

              {/* Single Primary CTA + Secondary Direct WhatsApp Link */}
              <motion.div
                initial={prefersReducedMotion ? false : {opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.45, delay: 0.38, ease: [0.16, 1, 0.3, 1]}}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <MagneticButton
                  onClick={onStartProblem}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#064E3B] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0F5132] cursor-pointer whitespace-nowrap shadow-sm"
                >
                  <span>Start With Your Business Problem</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>

                <a
                  href={`${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(
                    'Hello Munawar, I would like to discuss building a connected digital system for my business.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#27272A]/25 bg-white px-5 py-3.5 text-sm font-semibold text-[#0A0A0A] transition-colors duration-150 hover:border-[#064E3B] hover:text-[#064E3B] whitespace-nowrap"
                >
                  <MessageSquare className="h-4 w-4 text-[#064E3B]" />
                  <span>Chat on WhatsApp ({CONTACT_INFO.phoneDisplay})</span>
                </a>
              </motion.div>
            </div>

            {/* Philosophy Quote Highlight Strip */}
            <motion.div
              initial={prefersReducedMotion ? false : {opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.44, ease: [0.16, 1, 0.3, 1]}}
              className="mt-10 rounded-xl border border-[#D4D4D8] bg-white p-5 sm:p-6"
            >
              <p className="font-mono text-[11px] font-bold tracking-wider text-[#B45309] uppercase">
                Problem First, Not Tools First
              </p>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#18181B] font-medium">
                “We start with the business problem, not a predetermined service or technology. Our solutions are shaped around each business’s priorities, budget, and ability to maintain them.”
              </p>
            </motion.div>
          </div>

          <div className="lg:col-span-6">
            <SystemDiagram />
          </div>
        </div>

        {/* Full-Width 4-Column Core Pillars Strip with Staggered Entrance */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#D4D4D8] bg-[#D4D4D8] sm:grid-cols-2 lg:grid-cols-4">
          {PHILOSOPHY_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.index}
              initial={prefersReducedMotion ? false : {opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{
                duration: 0.4,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="bg-white p-6 transition-colors duration-150 hover:bg-[#F3F6F4]"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-xs font-bold tabular-nums text-[#B45309]">
                  {pillar.index}
                </span>
                <span className="text-xs font-medium text-[#52525B]">
                  Core Pillar
                </span>
              </div>
              <h2 className="mt-3 text-base font-bold text-[#0A0A0A]">
                {pillar.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#27272A]">
                {pillar.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
