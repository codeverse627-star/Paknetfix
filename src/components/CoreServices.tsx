import React, {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {MAIN_SERVICES, MainServicePillar} from '../data/paknetfix';
import {MediaFrame} from './MediaFrame';

interface CoreServicesProps {
  onSelectService: (service: MainServicePillar) => void;
}

function InteractiveServiceCard({
  service,
  index,
  onSelect,
}: {
  service: MainServicePillar;
  index: number;
  onSelect: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({rotateX: 0, rotateY: 0, spotX: 50, spotY: 50});

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width;
    const yPct = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - yPct) * 5,
      rotateY: (xPct - 0.5) * 5,
      spotX: xPct * 100,
      spotY: yPct * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({rotateX: 0, rotateY: 0, spotX: 50, spotY: 50});
  };

  return (
    <motion.article
      initial={prefersReducedMotion ? false : {opacity: 0, y: 24}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.15}}
      transition={{
        duration: 0.45,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReducedMotion
          ? undefined
          : {
              transformPerspective: 1000,
              rotateX: tilt.rotateX,
              rotateY: tilt.rotateY,
            }
      }
      className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#D4D4D8] bg-white transition-colors duration-200 hover:border-[#064E3B] shadow-xs hover:shadow-xl hover:shadow-[#064E3B]/8"
    >
      {/* Subtle Cursor Spotlight */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{
            background: `radial-gradient(380px circle at ${tilt.spotX}% ${tilt.spotY}%, rgba(6, 78, 59, 0.06), transparent 65%)`,
          }}
        />
      )}

      {/* Visual Header */}
      <div className="relative aspect-[16/9] overflow-hidden border-b border-[#D4D4D8] bg-[#052E1E]">
        <MediaFrame
          src={service.image}
          alt={service.imageAlt}
          fit="cover"
          className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          fallbackTitle={service.shortTitle}
          fallbackSubtitle="PaKNetFiX Core Service"
        />
        <span className="absolute top-3 left-3 rounded-md bg-[#0A0A0A]/85 px-2.5 py-1 font-mono text-xs font-bold text-[#F59E0B]">
          {service.index}
        </span>
      </div>

      {/* Card Body (Minimal, Executive Copy) */}
      <div className="relative z-20 flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="text-xl font-bold tracking-tight text-[#0A0A0A]">
            {service.shortTitle}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#27272A]">
            {service.summary}
          </p>

          <ul className="mt-5 space-y-2 border-t border-[#E4E4E7] pt-4">
            {service.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-xs font-semibold text-[#18181B]"
              >
                <span className="font-mono text-[#064E3B]">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={onSelect}
          className="mt-6 flex w-full items-center justify-between rounded-lg border border-[#D4D4D8] bg-[#F8F7F4] px-4 py-3 text-sm font-bold text-[#064E3B] transition-colors duration-150 group-hover:border-[#064E3B] group-hover:bg-[#064E3B] group-hover:text-white cursor-pointer"
        >
          <span>View Full Details ({service.subCapabilities.length} Areas)</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </motion.article>
  );
}

export function CoreServices({onSelectService}: CoreServicesProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="services" className="border-b border-[#D4D4D8] bg-[#F8F7F4] py-20 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : {opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col justify-between gap-4 border-b border-[#D4D4D8] pb-8 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold tracking-wider text-[#B45309] uppercase">
              01 · Core Capabilities
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] text-balance">
              Three Focus Areas.{' '}
              <span className="font-serif italic font-semibold text-[#064E3B]">
                Engineered as One System.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#27272A]">
            Select any core pillar below to inspect its full deliverables, workflows, and scope.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {MAIN_SERVICES.map((service, idx) => (
            <InteractiveServiceCard
              key={service.id}
              service={service}
              index={idx}
              onSelect={() => onSelectService(service)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
