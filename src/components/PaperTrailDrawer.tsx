import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileText, X } from 'lucide-react';
import { PAPER_TRAIL_DOCS } from '../config/videos';

interface PaperTrailDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function PaperTrailDrawer({ open, onClose }: PaperTrailDrawerProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const t = window.setTimeout(() => closeRef.current?.focus(), 60);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(t);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="paper-trail-title"
        >
          <motion.button
            type="button"
            aria-label="Close Paper Trail drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050507]/75 backdrop-blur-sm cursor-pointer"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[460px] h-full bg-[#0F1014] border-l border-white/[0.1] p-6 sm:p-8 flex flex-col justify-between overflow-y-auto"
          >
            <div className="space-y-8">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[#E09F5A]">
                    Paper Trail
                  </p>
                  <h3
                    id="paper-trail-title"
                    className="font-display text-2xl font-bold text-[#F4F4F0] mt-1"
                  >
                    Formal documentation
                  </h3>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  aria-label="Close Paper Trail"
                  onClick={onClose}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-white/[0.12] text-[#F4F4F0] hover:border-[#E09F5A] hover:text-[#E09F5A] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm text-[#8E929B] leading-relaxed">
                Two focused tracks kept current — one centered on embedded hardware and research,
                the other on product growth, operations, and direction.
              </p>

              <div className="space-y-4">
                {PAPER_TRAIL_DOCS.map((doc) => (
                  <a
                    key={doc.id}
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-xl p-5 bg-[#050507] border border-white/[0.08] hover:border-[#E09F5A]/60 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 font-mono text-[11px] text-[#8E929B]">
                          <FileText className="w-3.5 h-3.5 text-[#E09F5A]" aria-hidden="true" />
                          <span>PDF</span>
                          <span aria-hidden="true" className="text-white/20">·</span>
                          <span>{doc.pages}</span>
                        </div>
                        <h4 className="font-display text-lg font-bold text-[#F4F4F0] group-hover:text-[#E09F5A] transition-colors">
                          {doc.title}
                        </h4>
                        <p className="font-mono text-[11px] leading-relaxed text-[#8E929B]">
                          {doc.focus}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#8E929B] group-hover:text-[#E09F5A] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-white/[0.08] font-mono text-[11px] text-[#8E929B]">
              B.Tech Electrical Engineering · NIT Agartala · 2024–2028
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
