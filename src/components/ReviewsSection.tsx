import {useState} from 'react';
import {Star} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {VERIFIED_REVIEWS} from '../data/paknetfix';

function FiveStars() {
  return (
    <div className="flex items-center gap-0.5 text-[#D97706]" aria-label="5.0 out of 5 stars">
      {Array.from({length: 5}).map((_, i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-[#D97706]" />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const marqueeItems = [...VERIFIED_REVIEWS, ...VERIFIED_REVIEWS];

  return (
    <section id="reviews" className="border-b border-[#D4D4D8] bg-white py-20 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : {opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col gap-5 border-b border-[#D4D4D8] pb-8 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-bold tracking-wider text-[#B45309] uppercase">
              04 · Verified Client Reviews
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] text-balance">
              Trusted for{' '}
              <span className="font-serif italic font-semibold text-[#064E3B]">
                Clarity & Discipline.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <FiveStars />
            <span className="font-mono text-base font-bold tabular-nums text-[#0A0A0A]">
              5.0 / 5
            </span>
            <span className="text-xs font-semibold text-[#52525B]">
              (5 Verified Reviews)
            </span>
          </div>
        </motion.div>
      </div>

      {/* Smooth Infinite Marquee */}
      <div className="group relative mt-8 border-y border-[#1E3A2F] bg-[#0B1612] py-3.5 overflow-hidden text-white">
        <div className="flex w-max animate-marquee gap-12 px-5">
          {marqueeItems.map((review, index) => (
            <div
              key={`${review.id}-${index}`}
              className="flex items-center gap-3 whitespace-nowrap text-xs sm:text-sm"
            >
              <span className="font-mono text-[#F59E0B] font-bold tabular-nums">
                5.0 ★
              </span>
              <span className="font-bold text-white">{review.author}</span>
              <span aria-hidden="true" className="text-[#F59E0B]">—</span>
              <span className="text-[#E4E4E7]">{review.highlight}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Clean Compact Reviews Grid (expandable full quote on click) */}
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 mt-10">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {VERIFIED_REVIEWS.map((review, index) => {
            const colSpanClass = index < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            const isExpanded = expandedId === review.id;
            return (
              <motion.article
                key={review.id}
                initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                whileHover={prefersReducedMotion ? undefined : {y: -3}}
                transition={{
                  duration: 0.3,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex flex-col justify-between rounded-xl border border-[#D4D4D8] bg-[#F8F7F4] p-6 transition-colors duration-200 hover:border-[#064E3B] hover:bg-white ${colSpanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-[#E4E4E7] pb-3 text-xs text-[#3F3F46]">
                    <div className="flex items-center gap-2">
                      <FiveStars />
                      <span className="font-mono font-bold tabular-nums text-[#0A0A0A]">
                        {review.rating.toFixed(1)}
                      </span>
                    </div>
                    <span className="font-medium text-[#52525B]">{review.date}</span>
                  </div>

                  <p className="mt-4 text-sm font-bold text-[#064E3B]">
                    “{review.highlight}”
                  </p>

                  <blockquote
                    className={`mt-2 text-sm leading-relaxed text-[#27272A] ${
                      isExpanded ? '' : 'line-clamp-3'
                    }`}
                  >
                    {review.quote}
                  </blockquote>

                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(isExpanded ? null : review.id)
                    }
                    className="mt-2 text-xs font-bold text-[#064E3B] hover:text-[#B45309] cursor-pointer"
                  >
                    {isExpanded ? 'Show less' : 'Read full review'}
                  </button>
                </div>

                <footer className="mt-5 border-t border-[#E4E4E7] pt-3.5">
                  <p className="text-sm font-bold text-[#0A0A0A]">
                    {review.author}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#52525B]">
                    {review.role}
                  </p>
                </footer>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
