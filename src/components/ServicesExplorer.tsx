import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {
  DiscoveryTopic,
  SERVICE_CATEGORIES,
  ServiceCategory,
  SERVICES_LIST,
} from '../data/paknetfix';

interface ServicesExplorerProps {
  onSelectService: (topic: DiscoveryTopic, serviceName: string) => void;
}

const CATEGORY_TO_TOPIC: Record<
  Exclude<ServiceCategory, 'All Capabilities'>,
  DiscoveryTopic
> = {
  'Web & Software': 'Custom Software / SaaS',
  'SEO & Growth': 'SEO & Customer Acquisition',
  'AI & Automation': 'AI & Workflow Automation',
  Consulting: 'Consulting',
};

export function ServicesExplorer({onSelectService}: ServicesExplorerProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory>('All Capabilities');
  const prefersReducedMotion = useReducedMotion();

  const filteredServices =
    selectedCategory === 'All Capabilities'
      ? SERVICES_LIST
      : SERVICES_LIST.filter((s) => s.category === selectedCategory);

  return (
    <section id="services" className="border-b border-[#D4D4D8] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Header + Filter Bar */}
        <motion.div
          initial={prefersReducedMotion ? false : {opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col gap-8 border-b border-[#D4D4D8] pb-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-xl">
            <p className="font-mono text-xs font-bold tracking-wider text-[#B45309] uppercase">
              02 · Full Capabilities Matrix
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] text-balance">
              12 Specialized Capabilities.{' '}
              <span className="font-serif italic font-semibold text-[#064E3B]">
                Coordinated Under One Roof.
              </span>
            </h2>
          </div>

          {/* Interactive Category Tabs with layoutId spring */}
          <div
            role="tablist"
            aria-label="Filter capabilities by domain"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#D4D4D8] bg-[#F8F7F4] p-1.5"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-[#27272A] hover:text-[#064E3B]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeServiceTab"
                      className="absolute inset-0 rounded-lg bg-[#064E3B]"
                      transition={{type: 'spring', stiffness: 360, damping: 28}}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Services Architectural Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => (
              <motion.article
                key={service.id}
                layout
                initial={prefersReducedMotion ? false : {opacity: 0, y: 18, scale: 0.98}}
                whileInView={{opacity: 1, y: 0, scale: 1}}
                viewport={{once: true, amount: 0.1}}
                exit={{opacity: 0, scale: 0.96}}
                whileHover={prefersReducedMotion ? undefined : {y: -4}}
                transition={{
                  duration: 0.3,
                  delay: Math.min(idx * 0.04, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#D4D4D8] bg-[#F8F7F4] p-6 transition-colors duration-200 hover:border-[#064E3B] hover:bg-white"
              >
                {/* Animated Top Accent Line on Hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#064E3B] to-[#D97706] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-[#E4E4E7] pb-3.5 text-xs">
                    <span className="font-mono font-bold tabular-nums text-[#064E3B]">
                      {service.index}
                    </span>
                    <span className="font-semibold text-[#52525B]">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold tracking-tight text-[#0A0A0A]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#27272A]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E4E4E7] pt-4">
                  <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs font-medium text-[#3F3F46]">
                    {service.deliverables.map((deliv, i) => (
                      <span key={deliv} className="inline-flex items-center">
                        <span>{deliv}</span>
                        {i < service.deliverables.length - 1 && (
                          <span aria-hidden="true" className="ml-2 text-[#A1A1AA]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectService(
                        CATEGORY_TO_TOPIC[service.category],
                        service.title
                      )
                    }
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#064E3B] transition-colors hover:text-[#B45309] cursor-pointer whitespace-nowrap"
                  >
                    <span>Enquire about {service.title.split(' ')[0]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
