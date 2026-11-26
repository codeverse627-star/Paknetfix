import React, {useEffect, useState} from 'react';
import {CheckCircle2, MessageSquare, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {
  CONTACT_INFO,
  DISCOVERY_TOPICS,
  DiscoveryTopic,
} from '../data/paknetfix';

interface ConsultationModalProps {
  isOpen: boolean;
  initialTopic: DiscoveryTopic;
  onClose: () => void;
}

export function ConsultationModal({
  isOpen,
  initialTopic,
  onClose,
}: ConsultationModalProps) {
  const [topic, setTopic] = useState<DiscoveryTopic>(initialTopic);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setTopic(initialTopic);
  }, [initialTopic]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const whatsappHref = `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(
    [
      'Hello Munawar, I would like to book a discovery call with PaKNetFiX.',
      `Focus Area: ${topic}`,
      name.trim() ? `Name: ${name.trim()}` : null,
      contact.trim() ? `Contact: ${contact.trim()}` : null,
      notes.trim() ? `Summary: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n')
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setError('Please enter your name and email or WhatsApp number.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-discovery-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            onClick={onClose}
            className="fixed inset-0 bg-[#111111]/70 backdrop-blur-xs"
          />

          <motion.div
            initial={{opacity: 0, scale: 0.97, y: 12}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.97, y: 12}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 w-full max-w-lg rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E4E4E7] pb-4">
              <div>
                <p className="font-mono text-[11px] tracking-wider text-[#D97706] uppercase">
                  PaKNetFiX Discovery Call
                </p>
                <h2
                  id="modal-discovery-title"
                  className="mt-1 text-xl font-bold tracking-tight text-[#111111]"
                >
                  Schedule a Scope & Systems Review
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E4E7] text-[#52525B] hover:border-[#111111] hover:text-[#111111] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-6 space-y-4">
                <div className="flex items-center gap-2.5 text-[#0F5132]">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-semibold text-[#111111]">
                    Request Ready for Confirmation
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#52525B]">
                  Click below to open WhatsApp with your discovery details pre-filled for Munawar Naimat ({CONTACT_INFO.phoneDisplay}), or close this window to continue browsing.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0F5132] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#064E3B]"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Confirm via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      onClose();
                    }}
                    className="rounded-lg border border-[#D4D4D8] px-4 py-2.5 text-sm font-medium text-[#111111] hover:border-[#0F5132] cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#27272A]">
                    Primary Focus Area
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value as DiscoveryTopic)}
                    className="mt-1.5 w-full rounded-lg border border-[#D4D4D8] bg-[#F8F7F4]/60 px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#0F5132] focus:bg-white focus:outline-none"
                  >
                    {DISCOVERY_TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-xs font-semibold text-[#27272A]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1.5 w-full rounded-lg border border-[#D4D4D8] bg-[#F8F7F4]/60 px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#0F5132] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-contact"
                    className="block text-xs font-semibold text-[#27272A]"
                  >
                    Email or WhatsApp *
                  </label>
                  <input
                    id="modal-contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="email@company.com or +92 ..."
                    className="mt-1.5 w-full rounded-lg border border-[#D4D4D8] bg-[#F8F7F4]/60 px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#0F5132] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-notes"
                    className="block text-xs font-semibold text-[#27272A]"
                  >
                    Brief Context
                  </label>
                  <textarea
                    id="modal-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Key goals, current bottlenecks, or timeline..."
                    className="mt-1.5 w-full rounded-lg border border-[#D4D4D8] bg-[#F8F7F4]/60 px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#0F5132] focus:bg-white focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-[#92400E]">{error}</p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4E7] pt-4">
                  <button
                    type="submit"
                    className="rounded-lg bg-[#0F5132] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#064E3B] cursor-pointer"
                  >
                    Request Discovery Call
                  </button>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5132] hover:text-[#064E3B]"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>WhatsApp Directly</span>
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
