import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, Instagram, Linkedin, Mail, Menu, X } from 'lucide-react';
import { CONTACT_LINKS } from '../data/portfolio';

interface NavbarProps {
  onOpenPaperTrail: () => void;
}

const NAV_LINKS = [
  { label: 'Reels', href: '#reels' },
  { label: 'Manifesto', href: '#manifesto' },
  { label: 'Work', href: '#work' },
  { label: 'Craft', href: '#craft' },
  { label: 'Contact', href: '#contact' },
];

const QUICK_CONTACTS = [
  {
    label: 'Email Sarthak',
    href: `mailto:${CONTACT_LINKS.email}`,
    icon: Mail,
    external: false,
    mobileVisible: true,
  },
  {
    label: 'GitHub',
    href: CONTACT_LINKS.github,
    icon: Github,
    external: true,
    mobileVisible: true,
  },
  {
    label: 'LinkedIn',
    href: CONTACT_LINKS.linkedin,
    icon: Linkedin,
    external: true,
    mobileVisible: false,
  },
  {
    label: 'Instagram',
    href: CONTACT_LINKS.instagram,
    icon: Instagram,
    external: true,
    mobileVisible: false,
  },
];

export function Navbar({ onOpenPaperTrail }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#050507]/88 backdrop-blur-md border-b border-white/[0.08]'
            : 'bg-gradient-to-b from-[#050507]/90 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-8 lg:px-10">
          {/* Zone 1: Wordmark + persistent quick contact buttons */}
          <div className="flex items-center gap-3 sm:gap-4 min-w-0 shrink-0">
            <a
              href="#top"
              className="font-display text-sm sm:text-base font-bold tracking-tight text-[#F4F4F0] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E09F5A]"
            >
              Sarthak Mehrishi
            </a>

            <span aria-hidden="true" className="h-4 w-px bg-white/[0.14] shrink-0" />

            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0" aria-label="Direct contact links">
              {QUICK_CONTACTS.map((contact) => {
                const Icon = contact.icon;
                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target={contact.external ? '_blank' : undefined}
                    rel={contact.external ? 'noopener noreferrer' : undefined}
                    aria-label={contact.label}
                    title={contact.label}
                    className={`${
                      contact.mobileVisible ? 'inline-flex' : 'hidden sm:inline-flex'
                    } items-center justify-center w-8 h-8 rounded-md text-[#8E929B] hover:text-[#E09F5A] hover:bg-white/[0.06] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E09F5A]`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Zone 2: Clean single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-8 text-[13px] font-medium text-[#8E929B]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-[#8E929B] hover:text-[#F4F4F0] transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#E09F5A] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E09F5A]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single restrained action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenPaperTrail}
              className="hidden md:inline-flex items-center px-3.5 py-1.5 text-[12px] font-mono tracking-wide text-[#F4F4F0] border border-white/[0.14] rounded-md hover:border-[#E09F5A]/70 hover:text-[#E09F5A] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E09F5A] cursor-pointer"
            >
              Paper Trail
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex md:hidden items-center justify-center w-11 h-11 text-[#F4F4F0] border border-white/[0.1] rounded-md hover:border-white/25 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 md:hidden bg-[#050507]/96 backdrop-blur-xl flex flex-col justify-between px-6 py-6"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between h-11">
              <span className="font-display text-base font-bold tracking-tight text-[#F4F4F0]">
                Sarthak Mehrishi
              </span>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center w-11 h-11 text-[#F4F4F0] border border-white/[0.12] rounded-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-6 my-auto">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-3xl font-bold tracking-tight text-[#F4F4F0] hover:text-[#E09F5A] transition-colors flex items-baseline gap-4 py-1"
                >
                  <span className="font-mono text-xs text-[#8E929B] tabular-nums">0{idx + 1}</span>
                  <span>{link.label}</span>
                </motion.a>
              ))}
            </nav>

            <div className="pt-6 border-t border-white/[0.08] flex flex-col gap-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPaperTrail();
                }}
                className="w-full py-3.5 px-4 text-center font-mono text-xs tracking-wide text-[#050507] bg-[#E09F5A] rounded-md hover:bg-[#eab173] transition-colors cursor-pointer"
              >
                Paper Trail (CV)
              </button>
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs text-[#8E929B] font-mono truncate">
                  {CONTACT_LINKS.email}
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  {QUICK_CONTACTS.map((contact) => {
                    const Icon = contact.icon;
                    return (
                      <a
                        key={contact.label}
                        href={contact.href}
                        target={contact.external ? '_blank' : undefined}
                        rel={contact.external ? 'noopener noreferrer' : undefined}
                        aria-label={contact.label}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-white/[0.12] text-[#C8CBD2] hover:text-[#E09F5A] hover:border-[#E09F5A] transition-colors"
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
