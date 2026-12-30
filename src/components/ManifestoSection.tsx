import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { VIDEO_ASSETS } from '../config/videos';

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Gentle vertical parallax scaled to the tighter manifesto frame
  const videoParallaxY = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      aria-labelledby="manifesto-heading"
      className="relative bg-[#050507] py-16 sm:py-20 lg:py-24 border-t border-white/[0.06] scroll-mt-16"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left 4 columns: crisp compact 9:16 vertical studio frame */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <motion.div
              style={{ y: videoParallaxY }}
              className="relative w-full max-w-[300px] sm:max-w-[320px] lg:max-w-[340px] aspect-[9/16] max-h-[60vh] rounded-xl overflow-hidden bg-[#0F1014] border border-white/[0.1] shadow-[0_0_64px_-22px_rgba(224,159,90,0.26)]"
            >
              <video
                src={VIDEO_ASSETS.manifestoPortrait.src}
                poster={VIDEO_ASSETS.manifestoPortrait.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label={VIDEO_ASSETS.manifestoPortrait.label}
                className="w-full h-full object-cover object-center"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050507]/85 via-[#050507]/25 to-transparent"
              />

              <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between font-mono text-[10px] text-[#F4F4F0]/80">
                <span>Agartala · Studio</span>
                <span className="text-[#E09F5A]">09:16</span>
              </div>
            </motion.div>
          </div>

          {/* Right 8 columns: tighter, punchier editorial manifesto copy */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            <p className="font-mono text-xs tracking-[0.14em] text-[#E09F5A]">
              02. The Manifesto
            </p>

            <h2
              id="manifesto-heading"
              className="font-display font-bold text-[#F4F4F0] text-[clamp(1.75rem,3vw,2.65rem)] leading-[1.08] tracking-[-0.03em] max-w-2xl"
            >
              The bench and the stage run on the same instinct.
            </h2>

            <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.65] text-[#C8CBD2] max-w-[60ch]">
              <p>
                At NIT Agartala, Electrical Engineering is the anchor — optical IR wearables at
                2 AM, a gate-level Intel 8085 microprocessor, custom STM32 PCBs in KiCad, and ESP32
                reactor telemetry.
              </p>
              <p>
                The other half is human scale: running operations for 1,700+ hostel residents,
                turning bare prototypes into 116K+ organic views and a ₹5L national pitch win, and
                directing stage productions like{' '}
                <em className="text-[#F4F4F0] not-italic font-medium">Mahabharata</em> or grading
                frames in DaVinci Resolve.
              </p>
              <p className="text-[#F4F4F0] font-medium">
                Hardware teaches honesty — physics does not negotiate. Cinema teaches why anyone
                should care. Everything I build sits at that seam.
              </p>
            </div>

            <div className="pt-5 mt-1 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-2xl">
              <div>
                <p className="font-mono text-[11px] tracking-[0.12em] text-[#8AB4D6] mb-1">
                  The Bench
                </p>
                <p className="text-[13px] text-[#8E929B] leading-relaxed">
                  nRF54L15 · STM32 · ESP32 · Intel 8085 · KiCad
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.12em] text-[#E09F5A] mb-1">
                  The System
                </p>
                <p className="text-[13px] text-[#8E929B] leading-relaxed">
                  1,700+ Resident Ops · GTM · Product Loops
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.12em] text-[#F4F4F0] mb-1">
                  The Stage
                </p>
                <p className="text-[13px] text-[#8E929B] leading-relaxed">
                  Direction · Acting · DaVinci Resolve · Launch Reels
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
