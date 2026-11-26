import {useRef} from 'react';
import {motion, useReducedMotion, useScroll, useSpring} from 'motion/react';
import {BRAND_ASSETS, PROCESS_STEPS} from '../data/paknetfix';
import {MediaFrame} from './MediaFrame';

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const {scrollYProgress} = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="how-we-work"
      ref={containerRef}
      className="border-b border-[#1E3A2F] bg-gradient-to-b from-[#07150F] via-[#0B120F] to-[#111111] py-20 sm:py-28 text-[#F8F7F4]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Governance Column + Leadership Visibility Image */}
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 lg:sticky lg:top-24"
          >
            <p className="font-mono text-xs font-bold tracking-wider text-[#F59E0B] uppercase">
              03 · How We Work
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Specialist-Led Delivery.{' '}
              <span className="font-serif italic font-semibold text-[#F59E0B]">
                Clear Governance.
              </span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#E4E4E7]">
              We operate through a specialist-led delivery model. Founder{' '}
              <span className="font-bold text-white">Munawar Naimat</span>{' '}
              leads business discovery, commercial planning, client communication, specialist coordination, and delivery oversight—while vetted specialists handle technical implementation within an agreed scope.
            </p>

            {/* Attached PaKNetFiX Leadership Visibility Visual */}
            <div className="mt-8 overflow-hidden rounded-xl border border-white/15 bg-[#121D18]">
              <div className="aspect-[16/9] overflow-hidden bg-[#052E1E]">
                <MediaFrame
                  src={BRAND_ASSETS.leadershipVisibility}
                  alt="If leadership needs a meeting to find out what is happening, visibility is weak. Less meetings. More visibility. Stronger decisions."
                  fit="cover"
                  className="h-full w-full"
                  fallbackTitle="Clear Leadership Visibility"
                  fallbackSubtitle="Less meetings. More visibility. Stronger decisions."
                />
              </div>
              <div className="p-4 border-t border-white/10 flex items-center justify-between gap-3 text-xs text-[#D4D4D8]">
                <span>Single-point client accountability</span>
                <span className="font-mono font-semibold text-[#F59E0B]">
                  2–10 Specialists
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Animated 4-Step Process Timeline */}
          <div className="lg:col-span-7 relative pl-8 sm:pl-11">
            {/* Static Vertical Track */}
            <div
              aria-hidden="true"
              className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-[2px] bg-white/15"
            />
            {/* Scroll-linked Progress Line */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                style={{scaleY, transformOrigin: 'top'}}
                className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-[3px] -ml-[0.5px] bg-gradient-to-b from-[#F59E0B] via-[#34D399] to-[#0F5132]"
              />
            )}

            <div className="flex flex-col gap-6">
              {PROCESS_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={prefersReducedMotion ? false : {opacity: 0, x: 24}}
                  whileInView={{opacity: 1, x: 0}}
                  viewport={{once: true, amount: 0.25}}
                  whileHover={prefersReducedMotion ? undefined : {x: 4}}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative rounded-xl border border-white/15 bg-white/[0.04] p-6 sm:p-7 transition-colors duration-200 hover:border-[#F59E0B]/70 hover:bg-white/[0.07]"
                >
                  {/* Node Marker aligned to vertical track */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] sm:-left-[37px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#F59E0B] bg-[#0B120F]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
                    <span className="font-mono text-xs font-bold tabular-nums text-[#F59E0B]">
                      Step {item.step}
                    </span>
                    <span className="text-xs font-medium text-[#D4D4D8]">
                      {item.governanceNote}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#E4E4E7]">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
