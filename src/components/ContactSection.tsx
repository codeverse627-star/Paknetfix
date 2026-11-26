import React, {useEffect, useState} from 'react';
import {ArrowUpRight, CheckCircle2, MessageSquare} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {
  CONTACT_INFO,
  DISCOVERY_TOPICS,
  DiscoveryTopic,
} from '../data/paknetfix';
import {MagneticButton} from './MagneticButton';

interface ContactSectionProps {
  selectedTopic: DiscoveryTopic;
  preselectedServiceNote?: string;
  onTopicChange: (topic: DiscoveryTopic) => void;
}

export function ContactSection({
  selectedTopic,
  preselectedServiceNote,
  onTopicChange,
}: ContactSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [contact, setContact] = useState('');
  const [challenge, setChallenge] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedServiceNote) {
      setChallenge((prev) => {
        if (prev.trim().length > 0) return prev;
        return `Interested in ${preselectedServiceNote}: `;
      });
    }
  }, [preselectedServiceNote]);

  const buildWhatsAppUrl = () => {
    const lines = [
      `Hello PaKNetFiX / Munawar,`,
      `Area of Focus: ${selectedTopic}`,
      name.trim() ? `Name: ${name.trim()}` : null,
      business.trim() ? `Business / Website: ${business.trim()}` : null,
      contact.trim() ? `Email / WhatsApp: ${contact.trim()}` : null,
      challenge.trim() ? `Business Challenge: ${challenge.trim()}` : null,
    ].filter(Boolean);

    return `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name so we know who to address.');
      return;
    }
    if (!contact.trim() || contact.trim().length < 5) {
      setError('Please enter a valid email address or WhatsApp number.');
      return;
    }
    if (!challenge.trim() || challenge.trim().length < 10) {
      setError('Please share a brief description of your current business challenge.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-[#F8F7F4] py-20 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Contact Details */}
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs font-bold tracking-wider text-[#B45309] uppercase">
              06 · Project Discovery
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] text-balance">
              Start With Your{' '}
              <span className="font-serif italic font-semibold text-[#064E3B]">
                Business Problem.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#27272A]">
              Share where your website, search visibility, or internal workflows are creating friction. Munawar Naimat reviews every enquiry personally to map a clear, practical scope.
            </p>

            <div className="mt-8 divide-y divide-[#E4E4E7] rounded-xl border border-[#D4D4D8] bg-white">
              <div className="p-5">
                <p className="font-mono text-[11px] font-bold tracking-wider text-[#B45309] uppercase">
                  Direct Phone / WhatsApp
                </p>
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-2 text-base font-bold text-[#0A0A0A] hover:text-[#064E3B] transition-colors"
                >
                  <span className="font-mono tabular-nums">
                    {CONTACT_INFO.phoneDisplay}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#064E3B]" />
                </a>
              </div>

              <div className="p-5">
                <p className="font-mono text-[11px] font-bold tracking-wider text-[#B45309] uppercase">
                  LinkedIn Company Profile
                </p>
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-2 text-base font-bold text-[#0A0A0A] hover:text-[#064E3B] transition-colors"
                >
                  <span>linkedin.com/company/paknetfix</span>
                  <ArrowUpRight className="h-4 w-4 text-[#064E3B]" />
                </a>
              </div>

              <div className="p-5">
                <p className="font-mono text-[11px] font-bold tracking-wider text-[#B45309] uppercase">
                  Location & Availability
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#0A0A0A]">
                  Karachi, Sindh, Pakistan · Available Remote Worldwide
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Discovery Form */}
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <div className="rounded-xl border border-[#D4D4D8] bg-white p-6 sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{opacity: 0, scale: 0.98}}
                  animate={{opacity: 1, scale: 1}}
                  className="py-6"
                >
                  <div className="flex items-center gap-3 text-[#064E3B]">
                    <CheckCircle2 className="h-6 w-6 shrink-0" />
                    <h3 className="text-xl font-bold tracking-tight text-[#0A0A0A]">
                      Discovery Brief Prepared
                    </h3>
                  </div>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#27272A]">
                    Thank you, <span className="font-bold text-[#0A0A0A]">{name}</span>. Your brief for{' '}
                    <span className="font-bold text-[#064E3B]">{selectedTopic}</span> is ready. For the fastest response from Munawar Naimat, send this structured brief directly via WhatsApp.
                  </p>

                  <div className="mt-6 rounded-lg border border-[#D4D4D8] bg-[#F8F7F4] p-4 text-xs sm:text-sm text-[#18181B] space-y-1.5">
                    <p>
                      <span className="font-mono font-semibold text-[#52525B]">Focus:</span> {selectedTopic}
                    </p>
                    {business && (
                      <p>
                        <span className="font-mono font-semibold text-[#52525B]">Business:</span> {business}
                      </p>
                    )}
                    <p>
                      <span className="font-mono font-semibold text-[#52525B]">Contact:</span> {contact}
                    </p>
                    <p>
                      <span className="font-mono font-semibold text-[#52525B]">Challenge:</span> {challenge}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#064E3B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0F5132]"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>Send via WhatsApp ({CONTACT_INFO.phoneDisplay})</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setChallenge('');
                      }}
                      className="rounded-lg border border-[#D4D4D8] px-4 py-3 text-sm font-semibold text-[#0A0A0A] hover:border-[#064E3B] cursor-pointer"
                    >
                      Edit Brief
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-[#0A0A0A]">
                      What do you need help with?
                    </label>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {DISCOVERY_TOPICS.map((topic) => {
                        const isActive = selectedTopic === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => onTopicChange(topic)}
                            className={`rounded-lg border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                              isActive
                                ? 'border-[#064E3B] bg-[#064E3B] text-white'
                                : 'border-[#D4D4D8] bg-[#F8F7F4] text-[#18181B] hover:border-[#064E3B] hover:text-[#064E3B]'
                            }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="discovery-name"
                        className="block text-xs font-bold text-[#18181B]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="discovery-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Tariq Mahmood"
                        className="mt-1.5 w-full rounded-lg border border-[#D4D4D8] bg-[#F8F7F4]/60 px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#52525B] focus:border-[#064E3B] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="discovery-business"
                        className="block text-xs font-bold text-[#18181B]"
                      >
                        Business / Website
                      </label>
                      <input
                        id="discovery-business"
                        type="text"
                        value={business}
                        onChange={(e) => setBusiness(e.target.value)}
                        placeholder="e.g., Acme Trading or acme.com"
                        className="mt-1.5 w-full rounded-lg border border-[#D4D4D8] bg-[#F8F7F4]/60 px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#52525B] focus:border-[#064E3B] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="discovery-contact"
                      className="block text-xs font-bold text-[#18181B]"
                    >
                      Email or WhatsApp Number *
                    </label>
                    <input
                      id="discovery-contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="name@company.com or +92 300 ..."
                      className="mt-1.5 w-full rounded-lg border border-[#D4D4D8] bg-[#F8F7F4]/60 px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#52525B] focus:border-[#064E3B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="discovery-challenge"
                      className="block text-xs font-bold text-[#18181B]"
                    >
                      Business Challenge & Priority *
                    </label>
                    <textarea
                      id="discovery-challenge"
                      rows={4}
                      required
                      value={challenge}
                      onChange={(e) => setChallenge(e.target.value)}
                      placeholder="Describe the bottleneck you want to solve (e.g., website not converting visitors, inconsistent search visibility, manual lead follow-ups)..."
                      className="mt-1.5 w-full rounded-lg border border-[#D4D4D8] bg-[#F8F7F4]/60 px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#52525B] focus:border-[#064E3B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg border border-[#D97706] bg-[#FEF3C7]/60 px-3.5 py-2.5 text-xs font-semibold text-[#92400E]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E4E7] pt-5">
                    <MagneticButton
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#064E3B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0F5132] cursor-pointer whitespace-nowrap"
                    >
                      <span>Prepare Discovery Brief</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </MagneticButton>

                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#064E3B] hover:text-[#B45309] whitespace-nowrap transition-colors"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>Send Directly via WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
