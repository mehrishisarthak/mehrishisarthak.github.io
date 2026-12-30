import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { CRAFT_WORKS, CONTACT_LINKS, type CraftWork } from '../data/portfolio';
import { buildYouTubeEmbedUrl } from '../utils/scrollMath';

function CraftPlateVisual({ work, isHovered }: { work: CraftWork; isHovered: boolean }) {
  if (work.previewPosterSrc || work.previewVideoSrc) {
    return (
      <div className="relative w-full h-full overflow-hidden bg-[#0A0B0E]">
        {work.previewPosterSrc && (
          <img
            src={work.previewPosterSrc}
            alt={work.title}
            referrerPolicy="no-referrer"
            className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
              work.visualType === 'mahabharata' ? 'object-[50%_22%]' : 'object-center'
            }`}
          />
        )}
        {work.previewVideoSrc && isHovered && (
          <video
            src={work.previewVideoSrc}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F1014]/90 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-full overflow-hidden bg-[#0A0B0E] flex items-center justify-center"
    />
  );
}

export function CraftShelf() {
  const [hoveredWorkId, setHoveredWorkId] = useState<string | null>(null);
  const [activeFilm, setActiveFilm] = useState<CraftWork | null>(null);

  const embedUrl = activeFilm?.youtubeUrl ? buildYouTubeEmbedUrl(activeFilm.youtubeUrl) : null;

  useEffect(() => {
    if (!activeFilm) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveFilm(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeFilm]);

  return (
    <section
      id="craft"
      aria-labelledby="craft-heading"
      className="relative bg-[#050507] py-24 sm:py-32 border-t border-white/[0.08] scroll-mt-16"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-12">
          <div className="space-y-3">
            <p className="font-mono text-xs tracking-[0.14em] text-[#E09F5A]">
              04. Director&apos;s Cut
            </p>
            <h2
              id="craft-heading"
              className="font-display font-bold text-[#F4F4F0] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.06] tracking-[-0.03em]"
            >
              Stage and screen.
            </h2>
          </div>
          <div className="space-y-3 max-w-md">
            <p className="text-sm sm:text-[15px] text-[#8E929B] leading-relaxed">
              Not a side hobby. The same obsession with pacing, tension, and light that shapes a
              hardware launch film shapes how I direct a room.
            </p>
            <a
              href={CONTACT_LINKS.aaveg}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wide text-[#E09F5A] hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E09F5A] rounded-sm"
            >
              <span>Aaveg Dramatics · aavegnita.in</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Horizontal gallery shelf */}
        <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar lg:grid lg:grid-cols-4 lg:overflow-visible">
          {CRAFT_WORKS.map((work) => {
            const hasFilm = Boolean(work.youtubeUrl);

            const cardInner = (
              <>
                <div className="relative aspect-[16/10] border-b border-white/[0.06] overflow-hidden">
                  <CraftPlateVisual work={work} isHovered={hoveredWorkId === work.id} />
                  {hasFilm && !work.hasBakedPlayIcon && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#050507]/18 group-hover:bg-[#050507]/08 transition-colors">
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#050507]/82 border border-white/25 text-[#F4F4F0] group-hover:border-[#E09F5A] group-hover:text-[#E09F5A] transition-colors">
                        <Play className="w-4 h-4 ml-0.5 fill-current" aria-hidden="true" />
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-5 sm:p-6 flex flex-col gap-2.5 flex-1">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-wide text-[#8E929B]">
                    <span>
                      <span className="text-[#E09F5A] tabular-nums">{work.index}</span>
                      <span aria-hidden="true" className="mx-2 text-white/20">·</span>
                      <span>{work.medium}</span>
                      <span aria-hidden="true" className="mx-2 text-white/20">·</span>
                      <span className="tabular-nums">{work.year}</span>
                    </span>
                    {hasFilm && (
                      <span className="text-[#E09F5A] whitespace-nowrap">Watch</span>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold tracking-[-0.015em] text-[#F4F4F0] group-hover:text-[#E09F5A] transition-colors">
                    {work.title}
                  </h3>
                  <p className="text-[13px] text-[#C8CBD2] leading-relaxed flex-1">{work.note}</p>
                  <p className="pt-3 border-t border-white/[0.06] font-mono text-[11px] text-[#8E929B] truncate">
                    {work.venue}
                  </p>
                </div>
              </>
            );

            return (
              <article
                key={work.id}
                onMouseEnter={() => setHoveredWorkId(work.id)}
                onMouseLeave={() => setHoveredWorkId(null)}
                className="group min-w-[280px] sm:min-w-[320px] lg:min-w-0 snap-start rounded-xl overflow-hidden bg-[#0F1014] border border-white/[0.08] hover:border-white/[0.2] transition-colors flex flex-col"
              >
                {hasFilm ? (
                  <button
                    type="button"
                    onClick={() => setActiveFilm(work)}
                    className="w-full h-full text-left flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E09F5A]"
                  >
                    {cardInner}
                  </button>
                ) : (
                  <div className="w-full h-full flex flex-col">{cardInner}</div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Cinema lightbox modal for YouTube productions */}
      <AnimatePresence>
        {activeFilm && embedUrl && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="film-modal-title"
          >
            <motion.button
              type="button"
              aria-label="Close video player"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveFilm(null)}
              className="absolute inset-0 bg-[#050507]/85 backdrop-blur-md cursor-pointer"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-4xl rounded-xl overflow-hidden bg-[#0F1014] border border-white/[0.14]"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/[0.08]">
                <div className="min-w-0">
                  <h4
                    id="film-modal-title"
                    className="font-display text-base sm:text-lg font-bold text-[#F4F4F0] truncate"
                  >
                    {activeFilm.title}
                  </h4>
                  <p className="font-mono text-[11px] text-[#8E929B] truncate">
                    {activeFilm.venue}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {activeFilm.youtubeUrl && (
                    <a
                      href={activeFilm.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-[#E09F5A] hover:underline"
                    >
                      <span>YouTube</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    aria-label="Close video modal"
                    onClick={() => setActiveFilm(null)}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-white/[0.12] text-[#F4F4F0] hover:border-[#E09F5A] hover:text-[#E09F5A] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="relative w-full aspect-video bg-[#050507]">
                <iframe
                  src={embedUrl}
                  title={activeFilm.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
