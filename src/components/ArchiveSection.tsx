import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FILTER_TABS, PROJECTS, type FilterOption, type ProjectItem } from '../data/portfolio';
import { filterProjects } from '../utils/scrollMath';
import { ProjectVisual } from './ProjectVisual';

interface ArchiveSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ArchiveSection({ onSelectProject }: ArchiveSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('ALL');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const visibleProjects = filterProjects(PROJECTS, activeFilter);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative bg-[#050507] py-24 sm:py-32 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Section header + segmented lens toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-12 border-b border-white/[0.08]">
          <div className="space-y-3">
            <p className="font-mono text-xs tracking-[0.14em] text-[#8AB4D6]">
              03. Dual-Core Archive
            </p>
            <h2
              id="work-heading"
              className="font-display font-bold text-[#F4F4F0] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.06] tracking-[-0.03em]"
            >
              The bench and the stage, indexed together.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter archive by discipline"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 rounded-lg bg-[#0F1014] border border-white/[0.08] self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-3.5 py-2 text-[12px] font-mono tracking-wide rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E09F5A] ${
                    isActive ? 'text-[#050507]' : 'text-[#8E929B] hover:text-[#F4F4F0]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="archive-active-lens"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-md bg-[#E09F5A]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento project grid — every row sums to 12 columns */}
        <motion.div
          layout
          data-testid="archive-grid"
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const isFeatureHorizontal =
                (activeFilter === 'ALL' && project.id === 'aaveg-theatre-cinema') ||
                visibleProjects.length === 1;

              const spanMapAll: Record<number, string> = {
                0: 'lg:col-span-7',
                1: 'lg:col-span-5',
                2: 'lg:col-span-6',
                3: 'lg:col-span-6',
                4: 'lg:col-span-7',
                5: 'lg:col-span-5',
                6: 'md:col-span-2 lg:col-span-12',
              };

              const colSpanClass =
                activeFilter === 'ALL'
                  ? spanMapAll[idx] ?? 'lg:col-span-6'
                  : visibleProjects.length === 1
                    ? 'md:col-span-2 lg:col-span-12'
                    : 'lg:col-span-6';

              const isHovered = hoveredId === project.id;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className={`${colSpanClass} group`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    onMouseEnter={() => setHoveredId(project.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(project.id)}
                    onBlur={() => setHoveredId(null)}
                    className={`w-full h-full text-left flex rounded-xl overflow-hidden bg-[#0F1014] border border-white/[0.08] hover:border-white/[0.22] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E09F5A] ${
                      isFeatureHorizontal ? 'flex-col lg:flex-row' : 'flex-col'
                    }`}
                  >
                    {/* Visual schematic / hover video preview frame */}
                    <div
                      className={`relative overflow-hidden border-white/[0.06] ${
                        isFeatureHorizontal
                          ? 'w-full h-56 lg:w-[44%] lg:h-auto lg:min-h-[260px] border-b lg:border-b-0 lg:border-r shrink-0'
                          : 'w-full h-48 sm:h-56 border-b'
                      }`}
                    >
                      <ProjectVisual
                        type={project.schematicType}
                        accentTone={project.accentTone}
                        previewPosterSrc={project.previewPosterSrc}
                        previewVideoSrc={project.previewVideoSrc}
                        previewFit={project.previewFit}
                        isHovered={isHovered}
                        title={project.title}
                      />
                    </div>

                    {/* Content body */}
                    <div className="flex flex-col flex-1 justify-between p-6 sm:p-7 gap-6">
                      <div className="space-y-3">
                        {/* Unboxed typographic metadata line */}
                        <div className="flex items-center justify-between gap-4 font-mono text-[11px] tracking-wide text-[#8E929B]">
                          <span>
                            <span className="tabular-nums text-[#F4F4F0]/70">{project.index}</span>
                            <span aria-hidden="true" className="mx-2 text-white/20">·</span>
                            <span>{project.categoryLabel}</span>
                          </span>
                          <span className="whitespace-nowrap">{project.period}</span>
                        </div>

                        <h3 className="font-display text-xl sm:text-[22px] font-bold tracking-[-0.02em] text-[#F4F4F0] group-hover:text-[#E09F5A] transition-colors duration-150">
                          {project.title}
                        </h3>

                        <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#8E929B]">
                          {project.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-4">
                        <span className="font-mono text-[11px] text-[#C8CBD2] tabular-nums truncate">
                          {project.highlightMetric}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#E09F5A] whitespace-nowrap shrink-0">
                          <span>Inspect</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
