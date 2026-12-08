import {ArrowUpRight, MessageSquare} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {CONTACT_INFO, MainServicePillar} from '../data/paknetfix';
import {Hero3DScene} from './Hero3DScene';
import {MagneticButton} from './MagneticButton';

interface HeroProps {
  onStartProblem: () => void;
  onInspectService: (service: MainServicePillar) => void;
}

export function Hero({onStartProblem, onInspectService}: HeroProps) {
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
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-10 pb-14 sm:pt-14 sm:pb-18">
        {/* Clean Unboxed Kicker */}
        <motion.div
          initial={prefersReducedMotion ? false : {opacity: 0, y: 8}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold text-[#27272A]"
        >
          <span className="font-mono tabular-nums text-[#064E3B] font-bold">
            5.0 ★ Verified Rating
          </span>
          <span aria-hidden="true" className="text-[#A1A1AA]">·</span>
          <span>Web Development, SEO & AI Automation</span>
          <span aria-hidden="true" className="text-[#A1A1AA]">·</span>
          <span>Remote Worldwide</span>
        </motion.div>

        {/* Split Hero: Executive Copy Left + Interactive 3D System Canvas Right */}
        <div className="mt-7 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <h1 className="text-[clamp(2.6rem,4.7vw,4.35rem)] font-bold leading-[1.04] tracking-tight text-[#0A0A0A] text-balance">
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
                className="mt-6 text-base sm:text-lg leading-relaxed text-[#27272A] max-w-lg"
              >
                We connect your <span className="font-semibold text-[#0A0A0A]">website</span>,{' '}
                <span className="font-semibold text-[#0A0A0A]">search visibility</span>, and{' '}
                <span className="font-semibold text-[#0A0A0A]">AI workflows</span> into one system that attracts customers and eliminates manual follow-ups.
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : {opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.45, delay: 0.32, ease: [0.16, 1, 0.3, 1]}}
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
                  <span>WhatsApp {CONTACT_INFO.phoneDisplay}</span>
                </a>
              </motion.div>
            </div>

            {/* Minimal Philosophy Note */}
            <motion.div
              initial={prefersReducedMotion ? false : {opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.38, ease: [0.16, 1, 0.3, 1]}}
              className="mt-10 rounded-xl border border-[#D4D4D8] bg-white p-5"
            >
              <p className="font-mono text-[11px] font-bold tracking-wider text-[#B45309] uppercase">
                Problem First · Not Tools First
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#18181B] font-medium">
                Every solution is tailored around your business priorities, budget, and your team’s ability to maintain it long-term.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Live Interactive Three.js 3D Architecture Canvas */}
          <div className="lg:col-span-6">
            <Hero3DScene onInspectService={onInspectService} />
          </div>
        </div>
      </div>
    </section>
  );
}
