import {useEffect} from 'react';
import {ArrowUpRight, MessageSquare, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {
  CONTACT_INFO,
  DiscoveryTopic,
  MainServicePillar,
} from '../data/paknetfix';
import {MediaFrame} from './MediaFrame';

interface ServiceDetailModalProps {
  service: MainServicePillar | null;
  onClose: () => void;
  onScopeService: (topic: DiscoveryTopic, note: string) => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onScopeService,
}: ServiceDetailModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && service) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            onClick={onClose}
            className="fixed inset-0 bg-[#0A0A0A]/75 backdrop-blur-xs"
          />

          <motion.div
            initial={{opacity: 0, scale: 0.97, y: 14}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.97, y: 14}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 my-auto w-full max-w-4xl overflow-hidden rounded-xl border border-[#D4D4D8] bg-[#F8F7F4] shadow-2xl max-h-[90vh] flex flex-col"
          >
            {/* Header Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-[#D4D4D8] bg-white px-6 py-5 shrink-0">
              <div>
                <p className="font-mono text-xs font-bold tracking-wider text-[#B45309] uppercase">
                  {service.index} · Core Capability Details
                </p>
                <h2
                  id="service-detail-title"
                  className="mt-1 text-2xl font-bold tracking-tight text-[#0A0A0A]"
                >
                  {service.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close service details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4D4D8] bg-white text-[#27272A] hover:border-[#0A0A0A] hover:text-[#0A0A0A] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
              {/* Top Overview + System Diagram */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6 space-y-4">
                  <p className="text-base sm:text-lg font-semibold text-[#064E3B]">
                    {service.tagline}
                  </p>
                  <p className="text-sm sm:text-base leading-relaxed text-[#27272A]">
                    {service.summary}
                  </p>
                  <div className="rounded-lg border border-[#D4D4D8] bg-white p-4">
                    <p className="font-mono text-[11px] font-bold tracking-wider text-[#B45309] uppercase">
                      Business Outcome
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#0A0A0A]">
                      {service.outcome}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-6 overflow-hidden rounded-xl border border-[#D4D4D8] bg-[#052E1E] aspect-[16/9]">
                  <MediaFrame
                    src={service.image}
                    alt={service.imageAlt}
                    fit="cover"
                    className="h-full w-full"
                    fallbackTitle={service.title}
                    fallbackSubtitle="PaKNetFiX Architecture"
                  />
                </div>
              </div>

              {/* All Sub-Services Inside This Pillar */}
              <div>
                <div className="flex items-center justify-between border-b border-[#D4D4D8] pb-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#0A0A0A] font-mono">
                    Included Specializations & Deliverables
                  </h3>
                  <span className="text-xs font-semibold text-[#52525B]">
                    Tailored to Scope
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {service.subCapabilities.map((sub) => (
                    <div
                      key={sub.index}
                      className="rounded-xl border border-[#D4D4D8] bg-white p-5"
                    >
                      <span className="font-mono text-xs font-bold text-[#064E3B]">
                        {sub.index}
                      </span>
                      <h4 className="mt-1.5 text-base font-bold text-[#0A0A0A]">
                        {sub.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#27272A]">
                        {sub.summary}
                      </p>
                      <div className="mt-4 border-t border-[#E4E4E7] pt-3 flex flex-wrap gap-x-2 gap-y-1 text-xs font-semibold text-[#3F3F46]">
                        {sub.deliverables.map((d, idx) => (
                          <span key={d} className="inline-flex items-center">
                            <span>{d}</span>
                            {idx < sub.deliverables.length - 1 && (
                              <span aria-hidden="true" className="ml-2 text-[#A1A1AA]">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D4D4D8] bg-white px-6 py-4 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onScopeService(service.topic, service.title);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#064E3B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F5132] cursor-pointer"
              >
                <span>Start Scope for {service.shortTitle}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <a
                href={`${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(
                  `Hello Munawar, I would like to discuss ${service.title} for my business.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D4D4D8] px-4 py-2.5 text-sm font-semibold text-[#0A0A0A] hover:border-[#064E3B] hover:text-[#064E3B]"
              >
                <MessageSquare className="h-4 w-4 text-[#064E3B]" />
                <span>Discuss on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
