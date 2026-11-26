import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {AnimatePresence, motion, useScroll, useSpring} from 'motion/react';
import {BRAND_ASSETS} from '../data/paknetfix';
import {MediaFrame} from './MediaFrame';

interface NavbarProps {
  onOpenModal: () => void;
}

const NAV_LINKS = [
  {label: 'Solutions', href: '#solutions'},
  {label: 'Services', href: '#services'},
  {label: 'How We Work', href: '#how-we-work'},
  {label: 'Reviews', href: '#reviews'},
  {label: 'About', href: '#about'},
];

export function Navbar({onOpenModal}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#F8F7F4]/95 border-b border-[#D4D4D8]">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-8 px-5 sm:px-8 h-16">
        {/* Zone 1: Brand Lockup */}
        <a
          href="#"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#064E3B]"
        >
          <div className="h-9 w-9 overflow-hidden rounded-lg border border-[#0F5132]/30 bg-[#052E1E] shrink-0">
            <MediaFrame
              src={BRAND_ASSETS.logo}
              alt="PaKNetFiX logo"
              fit="contain"
              className="h-full w-full"
              fallbackTitle="PNF"
              fallbackSubtitle=""
            />
          </div>
          <span className="text-lg font-bold tracking-tight text-[#0A0A0A]">
            PaKNetFiX
          </span>
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#27272A]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#064E3B] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#D97706] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#064E3B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            whileHover={{scale: 1.02}}
            whileTap={{scale: 0.98}}
            onClick={onOpenModal}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#064E3B] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0F5132] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
          >
            Book Discovery Call
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#D4D4D8] bg-white text-[#0A0A0A] transition-colors hover:border-[#064E3B] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll-linked Viewport Reading Bar */}
      <motion.div
        aria-hidden="true"
        style={{scaleX, transformOrigin: 'left'}}
        className="h-[2.5px] w-full bg-gradient-to-r from-[#064E3B] via-[#0F5132] to-[#D97706]"
      />

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
            className="md:hidden border-b border-[#D4D4D8] bg-[#F8F7F4] px-5 py-5"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-base font-semibold text-[#0A0A0A] border-b border-[#E4E4E7] hover:text-[#064E3B]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal();
                }}
                className="mt-2 w-full rounded-lg bg-[#064E3B] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0F5132] cursor-pointer"
              >
                Book Discovery Call
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
