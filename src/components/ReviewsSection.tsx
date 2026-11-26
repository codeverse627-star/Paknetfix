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
  const marqueeItems = [...VERIFIED_REVIEWS, ...VERIFIED_REVIEWS];

  return (
    <section id="reviews" className="border-b border-[#D4D4D8] bg-white py-20 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Verified Rating Summary Header */}
        <motion.div
          initial={prefersReducedMotion ? false : {opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col gap-6 border-b border-[#D4D4D8] pb-8 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold tracking-wider text-[#B45309] uppercase">
              05 · Verified Client Reviews
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] text-balance">
              Trusted for{' '}
              <span className="font-serif italic font-semibold text-[#064E3B]">
                Clarity, Structure & Discipline.
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-1.5">
            <div className="flex items-center gap-2.5">
              <FiveStars />
              <span className="font-mono text-lg font-bold tabular-nums text-[#0A0A0A]">
                5.0 out of 5
              </span>
            </div>
            <p className="text-xs font-semibold text-[#3F3F46]">
              5 Verified Client Reviews · Unedited Feedback
            </p>
          </div>
        </motion.div>
      </div>

      {/* Smooth Infinite Horizontal Marquee of Key Client Takeaways (Dark Emerald-Obsidian Contrast Strip) */}
      <div className="group relative mt-10 border-y border-[#1E3A2F] bg-[#0B1612] py-4 overflow-hidden text-white">
        <div className="flex w-max animate-marquee gap-12 px-5">
          {marqueeItems.map((review, index) => (
            <div
              key={`${review.id}-${index}`}
              className="flex items-center gap-3 whitespace-nowrap text-xs sm:text-sm"
            >
              <span className="font-mono text-[#F59E0B] font-bold tabular-nums">
                5.0 ★
              </span>
              <span className="font-bold text-white">
                {review.author}
              </span>
              <span aria-hidden="true" className="text-[#F59E0B]">
                —
              </span>
              <span className="text-[#E4E4E7]">{review.highlight}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Complete 5-Card Authentic Reviews Grid */}
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 mt-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {VERIFIED_REVIEWS.map((review, index) => {
            const colSpanClass = index < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            return (
              <motion.article
                key={review.id}
                initial={prefersReducedMotion ? false : {opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                whileHover={prefersReducedMotion ? undefined : {y: -4}}
                transition={{
                  duration: 0.35,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex flex-col justify-between rounded-xl border border-[#D4D4D8] bg-[#F8F7F4] p-6 sm:p-7 transition-colors duration-200 hover:border-[#064E3B] hover:bg-white ${colSpanClass}`}
              >
                <div>
                  {/* Clean Unboxed Metadata Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E4E7] pb-3.5 text-xs text-[#3F3F46]">
                    <div className="flex items-center gap-2">
                      <FiveStars />
                      <span className="font-mono font-bold tabular-nums text-[#0A0A0A]">
                        {review.rating.toFixed(1)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 font-medium">
                      <span>{review.date}</span>
                      <span aria-hidden="true" className="text-[#A1A1AA]">·</span>
                      <span className="text-[#064E3B] font-bold">
                        {review.service}
                      </span>
                    </div>
                  </div>

                  {/* Full Verbatim Quote */}
                  <blockquote className="mt-5 text-sm sm:text-[15px] leading-relaxed text-[#18181B]">
                    “{review.quote}”
                  </blockquote>
                </div>

                {/* Author Attribution */}
                <footer className="mt-6 border-t border-[#E4E4E7] pt-4">
                  <p className="text-sm font-bold text-[#0A0A0A]">
                    {review.author}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#3F3F46]">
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
