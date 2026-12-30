import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Play, Volume2, VolumeX, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [videoActivated, setVideoActivated] = useState(false);

  useEffect(() => {
    setActiveMediaIdx(0);
    setIsMuted(false);
    setVideoActivated(false);
  }, [project?.id]);

  useEffect(() => {
    setVideoActivated(false);
  }, [activeMediaIdx]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(timer);
    };
  }, [project, onClose]);

  const gallery = project?.mediaGallery ?? [];
  const activeMedia = gallery[activeMediaIdx];

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Scrim backdrop */}
          <motion.button
            type="button"
            aria-label="Close project detail drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050507]/75 backdrop-blur-sm cursor-pointer"
          />

          {/* Slide-over panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[680px] h-full bg-[#0F1014] border-l border-white/[0.1] overflow-y-auto flex flex-col"
          >
            {/* Top sticky drawer header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 sm:px-8 h-16 bg-[#0F1014]/92 backdrop-blur-md border-b border-white/[0.08]">
              <div className="font-mono text-[11px] tracking-wide text-[#8E929B] truncate">
                <span className="tabular-nums text-[#E09F5A]">{project.index}</span>
                <span aria-hidden="true" className="mx-2 text-white/20">·</span>
                <span>{project.categoryLabel}</span>
                <span aria-hidden="true" className="mx-2 text-white/20">·</span>
                <span>{project.period}</span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close details"
                onClick={onClose}
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-white/[0.12] text-[#F4F4F0] hover:border-[#E09F5A] hover:text-[#E09F5A] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Interactive Media Gallery or Schematic */}
            <div className="border-b border-white/[0.08] shrink-0">
              {activeMedia ? (
                <div className="flex flex-col">
                  <div
                    className={`relative w-full h-64 sm:h-80 flex items-center justify-center overflow-hidden ${
                      project.id === 'digital-8085' || activeMedia.id === 'stm32-schematic'
                        ? 'bg-[#F3F4F6]'
                        : 'bg-[#08090C]'
                    }`}
                  >
                    {activeMedia.type === 'video' ? (
                      !videoActivated ? (
                        <div className="relative w-full h-full flex items-center justify-center bg-[#08090C]">
                          {activeMedia.poster && (
                            <img
                              src={activeMedia.poster}
                              alt={`${project.title} — ${activeMedia.label}`}
                              className={`w-full h-full ${
                                activeMedia.fit === 'contain' ? 'object-contain' : 'object-cover'
                              }`}
                            />
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              setIsMuted(false);
                              setVideoActivated(true);
                            }}
                            aria-label={`Play ${activeMedia.label}`}
                            className="group absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-[#050507]/35 hover:bg-[#050507]/18 transition-colors cursor-pointer"
                          >
                            <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#050507]/85 border border-white/25 text-[#F4F4F0] group-hover:border-[#E09F5A] group-hover:text-[#E09F5A] transition-colors">
                              <Play className="w-4 h-4 ml-0.5 fill-current" aria-hidden="true" />
                            </span>
                            {activeMedia.hasAudio && (
                              <span className="font-mono text-[11px] text-[#F4F4F0]/90 bg-[#050507]/78 px-2.5 py-0.5 rounded-sm border border-white/10">
                                Click to stream with sound
                              </span>
                            )}
                          </button>
                        </div>
                      ) : (
                        <>
                          <video
                            key={activeMedia.src}
                            src={activeMedia.src}
                            poster={activeMedia.poster}
                            autoPlay
                            muted={isMuted}
                            controls
                            playsInline
                            className={`w-full h-full ${
                              activeMedia.fit === 'contain' ? 'object-contain' : 'object-cover'
                            }`}
                          />
                          {activeMedia.hasAudio && (
                            <button
                              type="button"
                              onClick={() => setIsMuted((prev) => !prev)}
                              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                              className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#050507]/85 text-[#F4F4F0] border border-white/15 font-mono text-[11px] hover:border-[#E09F5A] hover:text-[#E09F5A] transition-colors cursor-pointer"
                            >
                              {isMuted ? (
                                <>
                                  <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Sound off</span>
                                </>
                              ) : (
                                <>
                                  <Volume2 className="w-3.5 h-3.5 text-[#E09F5A]" aria-hidden="true" />
                                  <span>Sound on</span>
                                </>
                              )}
                            </button>
                          )}
                        </>
                      )
                    ) : (
                      <img
                        src={activeMedia.src}
                        alt={`${project.title} — ${activeMedia.label}`}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full ${
                          activeMedia.fit === 'contain' ? 'object-contain p-2' : 'object-cover'
                        }`}
                      />
                    )}
                  </div>

                  {gallery.length > 1 && (
                    <div
                      role="tablist"
                      aria-label="Project media views"
                      className="flex items-center gap-2 px-6 sm:px-8 py-3 bg-[#0A0B0E] border-t border-white/[0.06] overflow-x-auto"
                    >
                      {gallery.map((item, idx) => {
                        const isActive = idx === activeMediaIdx;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActiveMediaIdx(idx)}
                            className={`px-3 py-1.5 rounded-md font-mono text-[11px] whitespace-nowrap transition-colors cursor-pointer ${
                              isActive
                                ? 'bg-[#E09F5A] text-[#050507]'
                                : 'text-[#8E929B] hover:text-[#F4F4F0] bg-white/[0.04]'
                            }`}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                <div className="w-full h-56 sm:h-64">
                  <ProjectVisual
                    type={project.schematicType}
                    accentTone={project.accentTone}
                    previewPosterSrc={project.previewPosterSrc}
                    previewVideoSrc={project.previewVideoSrc}
                    previewFit={project.previewFit}
                    isHovered
                    title={project.title}
                  />
                </div>
              )}
            </div>

            {/* Content body */}
            <div className="p-6 sm:p-8 space-y-7 flex-1">
              <div className="space-y-2.5">
                <h3
                  id="drawer-project-title"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#F4F4F0]"
                >
                  {project.title}
                </h3>
                <p className="text-[15px] text-[#E09F5A]">{project.subtitle}</p>
                <p className="font-mono text-xs text-[#8E929B] pt-1">{project.role}</p>
              </div>

              <p className="text-[15px] leading-[1.7] text-[#C8CBD2]">{project.summary}</p>

              {/* Architecture notes */}
              <div className="space-y-3.5 pt-6 border-t border-white/[0.08]">
                <h4 className="font-mono text-xs tracking-[0.12em] text-[#8AB4D6]">
                  Architecture &amp; Execution
                </h4>
                <ul className="space-y-3 text-[14px] leading-relaxed text-[#C8CBD2]">
                  {project.architectureNotes.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="font-mono text-[11px] text-[#8E929B] tabular-nums pt-1 shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Real outcomes */}
              <div className="space-y-3.5 pt-6 border-t border-white/[0.08]">
                <h4 className="font-mono text-xs tracking-[0.12em] text-[#E09F5A]">
                  Verified Outcomes
                </h4>
                <ul className="space-y-2.5 text-[14px] leading-relaxed text-[#F4F4F0]">
                  {project.outcomes.map((outcome, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span aria-hidden="true" className="text-[#E09F5A] mt-0.5">—</span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack as clean unboxed monospace metadata */}
              <div className="space-y-2.5 pt-6 border-t border-white/[0.08]">
                <h4 className="font-mono text-xs tracking-[0.12em] text-[#8E929B]">
                  Tools &amp; Stack
                </h4>
                <p className="font-mono text-[12px] leading-relaxed text-[#C8CBD2]">
                  {project.stack.join(' · ')}
                </p>
              </div>

              {/* External links */}
              {project.links.length > 0 && (
                <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-4">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md font-mono text-xs text-[#050507] bg-[#F4F4F0] hover:bg-[#E09F5A] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
