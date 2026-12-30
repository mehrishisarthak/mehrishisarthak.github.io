import { useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import type { ProjectItem } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { HeroSequence } from './components/HeroSequence';
import { ProductReelsSection } from './components/ProductReelsSection';
import { ManifestoSection } from './components/ManifestoSection';
import { TelemetryStrip } from './components/TelemetryStrip';
import { ArchiveSection } from './components/ArchiveSection';
import { CraftShelf } from './components/CraftShelf';
import { Footer } from './components/Footer';
import { ProjectDrawer } from './components/ProjectDrawer';
import { PaperTrailDrawer } from './components/PaperTrailDrawer';
import { SitePreloader } from './components/SitePreloader';
import { CustomCursor } from './components/CustomCursor';

function ScrollProgressEdge() {
  const { scrollYProgress } = useScroll();
  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: smoothScale }}
      className="fixed top-0 left-0 right-0 z-[55] h-[2px] bg-[#E09F5A] origin-left pointer-events-none"
    />
  );
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [paperTrailOpen, setPaperTrailOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050507] text-[#F4F4F0] relative">
        <SitePreloader />
        <CustomCursor />
        <ScrollProgressEdge />
        {/* Subtle low-opacity tactile film grain */}
        <div aria-hidden="true" className="film-grain" />

        <Navbar onOpenPaperTrail={() => setPaperTrailOpen(true)} />

        <main>
          <HeroSequence />
          <ProductReelsSection />
          <ManifestoSection />
          <TelemetryStrip />
          <ArchiveSection onSelectProject={(project) => setSelectedProject(project)} />
          <CraftShelf />
        </main>

        <Footer onOpenPaperTrail={() => setPaperTrailOpen(true)} />

        <ProjectDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <PaperTrailDrawer
          open={paperTrailOpen}
          onClose={() => setPaperTrailOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
