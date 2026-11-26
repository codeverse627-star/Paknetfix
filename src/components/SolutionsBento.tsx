import React, {useState} from 'react';
import {ArrowLeft, ArrowRight, ArrowUpRight} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {
  CORE_SOLUTIONS,
  DiscoveryTopic,
  SYSTEM_FRAMEWORK_VISUALS,
} from '../data/paknetfix';
import {MediaFrame} from './MediaFrame';

interface SolutionsBentoProps {
  onSelectTopic: (topic: DiscoveryTopic) => void;
}

function BentoCard({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [spotlight, setSpotlight] = useState({x: 0, y: 0, active: false});

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <motion.article
      initial={prefersReducedMotion ? false : {opacity: 0, y: 24}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.15}}
      transition={{duration: 0.45, delay, ease: [0.16, 1, 0.3, 1]}}
      whileHover={prefersReducedMotion ? undefined : {y: -4}}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({...prev, active: false}))}
      className={`relative overflow-hidden rounded-xl border border-[#D4D4D8] bg-white transition-colors duration-200 hover:border-[#064E3B] ${className ?? ''}`}
    >
      {spotlight.active && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
          style={{
            background: `radial-gradient(520px circle at ${spotlight.x}px ${spotlight.y}px, rgba(6, 78, 59, 0.07), transparent 60%)`,
          }}
        />
      )}
      {children}
    </motion.article>
  );
}

export function SolutionsBento({onSelectTopic}: SolutionsBentoProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeVisual = SYSTEM_FRAMEWORK_VISUALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? SYSTEM_FRAMEWORK_VISUALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SYSTEM_FRAMEWORK_VISUALS.length);
  };

  return (
    <section id="solutions" className="border-b border-[#D4D4D8] bg-[#F8F7F4] py-20 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : {opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col justify-between gap-6 border-b border-[#D4D4D8] pb-8 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold tracking-wider text-[#B45309] uppercase">
              01 · Core Solutions Architecture
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] text-balance">
              Three Connected Pillars.{' '}
              <span className="font-serif italic font-semibold text-[#064E3B]">
                One Commercial System.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#27272A]">
            Rather than selling isolated deliverables, we align your website, customer acquisition, and internal workflows so growth compounds reliably.
          </p>
        </motion.div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {CORE_SOLUTIONS.map((solution, idx) => {
            const isHeroBento = idx === 0;
            return (
              <BentoCard
                key={solution.index}
                delay={idx * 0.08}
                className={`group flex flex-col justify-between ${
                  isHeroBento ? 'lg:col-span-12 lg:grid lg:grid-cols-12' : 'lg:col-span-6'
                }`}
              >
                <div
                  className={`relative z-20 flex flex-col justify-between p-6 sm:p-8 ${
                    isHeroBento ? 'lg:col-span-6' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-4">
                      <span className="font-mono text-sm font-bold tabular-nums text-[#064E3B]">
                        {solution.index} / Core Solution
                      </span>
                      <span className="text-xs font-semibold text-[#52525B]">
                        Systems Pillar
                      </span>
                    </div>

                    <h3 className="mt-6 text-2xl font-bold tracking-tight text-[#0A0A0A]">
                      {solution.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#27272A]">
                      {solution.summary}
                    </p>

                    <div className="mt-6 border-t border-[#E4E4E7] pt-5">
                      <p className="font-mono text-[11px] font-bold tracking-wider text-[#B45309] uppercase">
                        Key Scope Components
                      </p>
                      <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {solution.deliverables.map((item) => (
                          <li
                            key={item}
                            className="text-sm font-medium text-[#18181B] flex items-start gap-2"
                          >
                            <span className="font-mono text-[#064E3B] font-bold">
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E4E7] pt-5">
                    <p className="text-xs font-semibold text-[#3F3F46] max-w-xs">
                      {solution.outcome}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectTopic(solution.focusArea as DiscoveryTopic)
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#064E3B] transition-colors hover:text-[#B45309] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Scope this solution</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>

                {/* Attached PaKNetFiX Visual Frame */}
                <div
                  className={`relative overflow-hidden bg-[#052E1E] ${
                    isHeroBento
                      ? 'lg:col-span-6 min-h-[240px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-[#D4D4D8]'
                      : 'aspect-[16/9] border-t border-[#D4D4D8]'
                  }`}
                >
                  <MediaFrame
                    src={solution.image}
                    alt={solution.imageAlt}
                    fit="cover"
                    className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    fallbackTitle={solution.title}
                    fallbackSubtitle="PaKNetFiX Systems Architecture"
                  />
                </div>
              </BentoCard>
            );
          })}
        </div>

        {/* Interactive System Blueprints Viewer (Dark High-Contrast Architectural Frame) */}
        <motion.div
          initial={prefersReducedMotion ? false : {opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="mt-14 rounded-xl border border-[#1E3A2F] bg-[#0B1612] p-6 sm:p-8 text-white"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-white/10 pb-6">
            <div>
              <p className="font-mono text-xs font-bold tracking-wider text-[#F59E0B] uppercase">
                System Blueprints & Operating Logic
              </p>
              <h3 className="mt-2 text-xl sm:text-2xl font-bold tracking-tight text-white">
                How Every Stage Reinforces the Next
              </h3>
            </div>

            {/* Interactive Tab Switcher */}
            <div
              role="tablist"
              aria-label="PaKNetFiX system blueprint slides"
              className="flex flex-wrap gap-1.5"
            >
              {SYSTEM_FRAMEWORK_VISUALS.map((visual, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={visual.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(index)}
                    className={`relative rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'text-white'
                        : 'text-[#D4D4D8] bg-white/5 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="blueprintTabIndicator"
                        className="absolute inset-0 rounded-lg bg-[#0F5132] border border-[#F59E0B]/60"
                        transition={{type: 'spring', stiffness: 360, damping: 28}}
                      />
                    )}
                    <span className="relative z-10 font-mono text-[#F59E0B] mr-1.5">
                      {visual.index}
                    </span>
                    <span className="relative z-10">{visual.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeVisual.id}
              initial={{opacity: 0, x: 14}}
              animate={{opacity: 1, x: 0}}
              exit={{opacity: 0, x: -14}}
              transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
              className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7 overflow-hidden rounded-lg border border-white/15 bg-[#052E1E] aspect-[16/9]">
                <MediaFrame
                  src={activeVisual.image}
                  alt={activeVisual.headline}
                  fit="cover"
                  className="h-full w-full"
                  fallbackTitle={activeVisual.headline}
                  fallbackSubtitle={activeVisual.label}
                />
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div>
                  <span className="font-mono text-xs tabular-nums text-[#F59E0B] font-bold">
                    Blueprint {activeVisual.index} of 06 · {activeVisual.label}
                  </span>
                  <h4 className="mt-3 text-2xl font-bold tracking-tight text-white">
                    {activeVisual.headline}
                  </h4>
                  <p className="mt-3 text-base leading-relaxed text-[#E4E4E7]">
                    {activeVisual.caption}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous blueprint"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:border-[#F59E0B] hover:text-[#F59E0B] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next blueprint"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:border-[#F59E0B] hover:text-[#F59E0B] transition-colors cursor-pointer"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTopic('Website & Digital Solutions')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F5132] border border-[#34D399]/30 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#064E3B] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Discuss Your Setup</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
