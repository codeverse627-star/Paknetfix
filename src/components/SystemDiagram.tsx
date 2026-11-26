import {useEffect, useState} from 'react';
import {ArrowRight, Pause, Play} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {BRAND_ASSETS} from '../data/paknetfix';
import {MediaFrame} from './MediaFrame';

interface SystemNode {
  id: string;
  step: string;
  label: string;
  shortTitle: string;
  inputs: string[];
  mechanism: string;
  outcome: string;
  metricLabel: string;
}

const SYSTEM_NODES: SystemNode[] = [
  {
    id: 'visibility',
    step: '01',
    label: 'Stage 01 · Acquisition & Trust',
    shortTitle: 'Website & Visibility',
    inputs: ['Technical & Local SEO', 'Buyer-Question Content', 'Clear Service Pages'],
    mechanism:
      'Aligns Google search intent with fast, credible landing architecture so ideal prospects understand your offer in seconds.',
    outcome: 'Attracts relevant, commercial-intent visitors instead of random clicks.',
    metricLabel: 'Search → Credibility',
  },
  {
    id: 'capture',
    step: '02',
    label: 'Stage 02 · Conversion & Routing',
    shortTitle: 'Enquiry Capture & CRM',
    inputs: ['Structured Intake Forms', 'WhatsApp & Call Routing', 'CRM Pipeline Stages'],
    mechanism:
      'Logs every inbound enquiry automatically into a structured CRM pipeline with clear ownership and zero spreadsheet leakage.',
    outcome: 'Every prospect is tracked from first visit through proposal and follow-up.',
    metricLabel: 'Visit → Tracked Lead',
  },
  {
    id: 'automation',
    step: '03',
    label: 'Stage 03 · Scale & Consistency',
    shortTitle: 'AI & Automated Follow-ups',
    inputs: ['AI Workflow Automation', 'AI Calling Agents', 'Consistent Handover'],
    mechanism:
      'Automates repetitive qualification, instant acknowledgements, and follow-up reminders while keeping human governance in control.',
    outcome: 'Faster response times, consistent customer experience, less manual overhead.',
    metricLabel: 'Lead → Repeat System',
  },
];

export function SystemDiagram() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [viewMode, setViewMode] = useState<'interactive' | 'blueprint'>('interactive');
  const prefersReducedMotion = useReducedMotion();
  const activeNode = SYSTEM_NODES[activeIndex];

  useEffect(() => {
    if (!isAutoPlaying || viewMode !== 'interactive' || prefersReducedMotion) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SYSTEM_NODES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, viewMode, prefersReducedMotion]);

  const handleSelectNode = (idx: number) => {
    setActiveIndex(idx);
    setIsAutoPlaying(false);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : {opacity: 0, y: 20}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1]}}
      className="flex h-full flex-col justify-between rounded-xl border border-[#1E3A2F] bg-gradient-to-br from-[#071B13] via-[#0B1612] to-[#111111] p-6 sm:p-7 text-[#F8F7F4] shadow-xl shadow-[#064E3B]/10"
    >
      {/* Top Bar of Architectural Panel */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-[#F59E0B] uppercase">
            Connected Growth Architecture
          </p>
          <p className="mt-1 text-sm text-[#E4E4E7]">
            How PaKNetFiX replaces isolated spikes with one system
          </p>
        </div>

        <div className="flex items-center gap-2">
          {viewMode === 'interactive' && (
            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-label={isAutoPlaying ? 'Pause stage cycle' : 'Auto-cycle stages'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#E4E4E7] hover:border-[#F59E0B] hover:text-[#F59E0B] transition-colors cursor-pointer"
            >
              {isAutoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
          )}

          <div
            role="tablist"
            aria-label="System showcase view"
            className="flex items-center gap-1 rounded-lg bg-black/40 p-1 border border-white/10"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'interactive'}
              onClick={() => setViewMode('interactive')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'interactive'
                  ? 'bg-[#0F5132] text-white'
                  : 'text-[#D4D4D8] hover:text-white'
              }`}
            >
              Interactive Flow
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'blueprint'}
              onClick={() => setViewMode('blueprint')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'blueprint'
                  ? 'bg-[#0F5132] text-white'
                  : 'text-[#D4D4D8] hover:text-white'
              }`}
            >
              System Visual
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <AnimatePresence mode="wait">
        {viewMode === 'interactive' ? (
          <motion.div
            key="interactive"
            initial={{opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -10}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="my-6 flex flex-1 flex-col justify-between gap-5"
          >
            {/* Interactive Connected Nodes Pipeline */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {SYSTEM_NODES.map((node, index) => {
                const isSelected = index === activeIndex;
                return (
                  <motion.button
                    key={node.id}
                    type="button"
                    whileHover={prefersReducedMotion ? undefined : {y: -3}}
                    whileTap={prefersReducedMotion ? undefined : {scale: 0.98}}
                    onClick={() => handleSelectNode(index)}
                    className={`group relative flex flex-col justify-between rounded-lg border p-4 text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-[#F59E0B] bg-[#0F2A1F]'
                        : 'border-white/10 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-bold tabular-nums ${
                          isSelected ? 'text-[#F59E0B]' : 'text-[#A1A1AA]'
                        }`}
                      >
                        {node.step}
                      </span>
                      {index < SYSTEM_NODES.length - 1 && (
                        <ArrowRight
                          className={`hidden sm:block h-3.5 w-3.5 transition-transform duration-200 ${
                            isSelected
                              ? 'text-[#F59E0B] translate-x-1'
                              : 'text-[#71717A]'
                          }`}
                        />
                      )}
                    </div>

                    <div className="mt-4">
                      <p className="text-sm font-bold text-white leading-snug">
                        {node.shortTitle}
                      </p>
                      <p
                        className={`mt-1 font-mono text-[11px] ${
                          isSelected ? 'text-[#FDE68A]' : 'text-[#A1A1AA]'
                        }`}
                      >
                        {node.metricLabel}
                      </p>
                    </div>

                    {isSelected && (
                      <motion.div
                        layoutId="activeSystemNodeBar"
                        className="mt-3 h-0.5 w-full bg-[#F59E0B]"
                        transition={{type: 'spring', stiffness: 360, damping: 28}}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Animated Signal Connector Rail */}
            <div className="relative h-2 w-full overflow-hidden rounded-full bg-black/50 border border-white/10">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#0F5132] to-[#10B981]"
                initial={false}
                animate={{
                  width: `${((activeIndex + 1) / SYSTEM_NODES.length) * 100}%`,
                }}
                transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
              />
              {!prefersReducedMotion && (
                <motion.div
                  className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-[#F59E0B] to-transparent"
                  animate={{x: ['-30%', '520%']}}
                  transition={{duration: 2.2, repeat: Infinity, ease: 'linear'}}
                />
              )}
            </div>

            {/* Active Stage Detail Readout */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{opacity: 0, x: 10}}
                animate={{opacity: 1, x: 0}}
                exit={{opacity: 0, x: -10}}
                transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                className="rounded-lg border border-white/12 bg-black/35 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#F59E0B]">
                    {activeNode.label}
                  </span>
                  <span className="font-mono text-xs text-[#D4D4D8]">
                    Stage {activeNode.step} of 03
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#F4F4F5]">
                  {activeNode.mechanism}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-4 sm:grid-cols-3">
                  {activeNode.inputs.map((item) => (
                    <div key={item} className="text-xs font-medium text-[#E4E4E7]">
                      <span className="font-mono text-[#34D399] mr-1.5">+</span>
                      {item}
                    </div>
                  ))}
                </div>

                <div className="mt-4 border-t border-white/10 pt-3 text-xs text-[#E4E4E7]">
                  <span className="font-semibold text-[#F59E0B]">Outcome: </span>
                  {activeNode.outcome}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="blueprint"
            initial={{opacity: 0, scale: 0.98}}
            animate={{opacity: 1, scale: 1}}
            exit={{opacity: 0, scale: 0.98}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="my-6 flex flex-1 flex-col justify-between gap-4"
          >
            <div className="overflow-hidden rounded-lg border border-[#F59E0B]/30 bg-[#052E1E] aspect-[16/9]">
              <MediaFrame
                src={BRAND_ASSETS.systemsHero}
                alt="PaKNetFiX From Services to Systems — connecting SEO, Website, and Automation into a unified growth system"
                fit="cover"
                className="h-full w-full"
                fallbackTitle="From Services to Systems"
                fallbackSubtitle="SEO · Website · Automation → System"
              />
            </div>
            <p className="text-xs leading-relaxed text-[#E4E4E7]">
              PaKNetFiX integrates SEO, website architecture, and workflow automation into one repeatable operating system—eliminating isolated campaign spikes.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Panel Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs text-[#D4D4D8]">
        <span>Select any stage above to inspect the workflow</span>
        <span className="font-mono font-semibold text-[#F59E0B]">
          Build Systems, Not Spikes.
        </span>
      </div>
    </motion.div>
  );
}
