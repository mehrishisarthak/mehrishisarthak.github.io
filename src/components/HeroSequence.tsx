import { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { VIDEO_ASSETS } from '../config/videos';
import {
  computeBeatState,
  computeStickyProgress,
  getActiveHeroBeat,
  lerp,
  progressToVideoTime,
} from '../utils/scrollMath';

export function HeroSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const beatOneRef = useRef<HTMLDivElement>(null);
  const beatTwoRef = useRef<HTMLDivElement>(null);
  const beatThreeRef = useRef<HTMLDivElement>(null);
  const progressRailRef = useRef<HTMLDivElement>(null);
  const progressLabelRef = useRef<HTMLSpanElement>(null);

  const [fallbackLoopMode, setFallbackLoopMode] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const lastSeekTimeRef = useRef(-1);
  const scrubFailedRef = useRef(false);
  const videoPrimedRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const applyVisuals = (p: number) => {
      const b1 = computeBeatState(p, 0, 0.3, { fadeOut: 0.09, maxOffset: 24 });
      const b2 = computeBeatState(p, 0.35, 0.68, { fadeIn: 0.09, fadeOut: 0.09, maxOffset: 24 });
      const b3 = computeBeatState(p, 0.75, 1.0, { fadeIn: 0.1, holdAtEnd: true, maxOffset: 20 });

      if (beatOneRef.current) {
        beatOneRef.current.style.opacity = b1.opacity.toFixed(3);
        beatOneRef.current.style.transform = `translate3d(0, ${b1.translateY}px, 0)`;
        beatOneRef.current.style.pointerEvents = b1.opacity > 0.2 ? 'auto' : 'none';
      }
      if (beatTwoRef.current) {
        beatTwoRef.current.style.opacity = b2.opacity.toFixed(3);
        beatTwoRef.current.style.transform = `translate3d(0, ${b2.translateY}px, 0)`;
        beatTwoRef.current.style.pointerEvents = b2.opacity > 0.2 ? 'auto' : 'none';
      }
      if (beatThreeRef.current) {
        beatThreeRef.current.style.opacity = b3.opacity.toFixed(3);
        beatThreeRef.current.style.transform = `translate3d(0, ${b3.translateY}px, 0)`;
        beatThreeRef.current.style.pointerEvents = b3.opacity > 0.2 ? 'auto' : 'none';
      }
      if (progressRailRef.current) {
        progressRailRef.current.style.transform = `scaleY(${p.toFixed(4)})`;
      }
      if (progressLabelRef.current) {
        const pct = Math.round(p * 100)
          .toString()
          .padStart(3, '0');
        progressLabelRef.current.textContent = `${pct}%`;
      }
      container.dataset.beat = String(getActiveHeroBeat(p));
    };

    const readScrollTarget = () => {
      const rect = container.getBoundingClientRect();
      const docTop = rect.top + window.scrollY;
      targetProgressRef.current = computeStickyProgress(
        window.scrollY,
        docTop,
        container.offsetHeight,
        window.innerHeight
      );
    };

    // Prime mobile video decoder silently on first interaction if needed
    const primeVideo = () => {
      if (videoPrimedRef.current || reducedMotion) return;
      videoPrimedRef.current = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (!scrubFailedRef.current) {
              video.pause();
            }
          })
          .catch(() => {
            // If programmatic play/scrub is completely blocked, gracefully fall back to autoplay loop
            scrubFailedRef.current = true;
            setFallbackLoopMode(true);
          });
      }
    };

    window.addEventListener('scroll', readScrollTarget, { passive: true });
    window.addEventListener('resize', readScrollTarget, { passive: true });
    window.addEventListener('touchstart', primeVideo, { passive: true, once: true });

    readScrollTarget();
    smoothProgressRef.current = targetProgressRef.current;
    applyVisuals(smoothProgressRef.current);

    let rafId = 0;
    const tick = () => {
      const target = targetProgressRef.current;
      const factor = reducedMotion ? 1 : 0.14;
      const next = Math.abs(target - smoothProgressRef.current) < 0.0006
        ? target
        : lerp(smoothProgressRef.current, target, factor);

      smoothProgressRef.current = next;
      applyVisuals(next);

      if (!reducedMotion && !scrubFailedRef.current && video.readyState >= 1) {
        const dur = Number.isFinite(video.duration) && video.duration > 0
          ? video.duration
          : VIDEO_ASSETS.heroSequence.durationSec;
        const desiredTime = progressToVideoTime(next, dur);
        if (Math.abs(desiredTime - lastSeekTimeRef.current) > 0.008 && !video.seeking) {
          try {
            video.currentTime = desiredTime;
            lastSeekTimeRef.current = desiredTime;
          } catch {
            scrubFailedRef.current = true;
            setFallbackLoopMode(true);
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', readScrollTarget);
      window.removeEventListener('resize', readScrollTarget);
      window.removeEventListener('touchstart', primeVideo);
    };
  }, [reducedMotion]);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;
    setVideoReady(true);
    if (!fallbackLoopMode && !reducedMotion) {
      video.pause();
      const target = progressToVideoTime(
        targetProgressRef.current,
        video.duration || VIDEO_ASSETS.heroSequence.durationSec
      );
      try {
        video.currentTime = target;
      } catch {
        setFallbackLoopMode(true);
      }
    }
  };

  return (
    <section
      id="top"
      ref={containerRef}
      data-testid="hero-sequence"
      data-beat="0"
      aria-label="Sarthak Mehrishi introduction"
      className="relative w-full h-[320vh] bg-[#050507]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-[#050507]">
        {/* Ambient tungsten & steel studio wash beneath video */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 28% 58%, rgba(224,159,90,0.08), transparent 44%), radial-gradient(circle at 74% 38%, rgba(138,180,214,0.07), transparent 42%)',
          }}
        />

        {/* Seamlessly masked 16:9 hardware assembly video — lifted gently so beats sit in clean dark studio margin */}
        <div className="relative w-full max-w-[1360px] aspect-video max-h-[76vh] -translate-y-[6vh] sm:-translate-y-[7vh] flex items-center justify-center px-0 sm:px-6">
          <video
            ref={videoRef}
            src={VIDEO_ASSETS.heroSequence.src}
            poster={
              reducedMotion
                ? VIDEO_ASSETS.heroSequence.fallbackEndPoster
                : VIDEO_ASSETS.heroSequence.poster
            }
            muted
            playsInline
            preload="auto"
            autoPlay={fallbackLoopMode && !reducedMotion}
            loop={fallbackLoopMode && !reducedMotion}
            onLoadedMetadata={handleLoadedMetadata}
            onCanPlay={() => setVideoReady(true)}
            aria-label={VIDEO_ASSETS.heroSequence.label}
            className={`w-full h-full object-contain hero-video-mask transition-opacity duration-700 ${
              videoReady || VIDEO_ASSETS.heroSequence.poster ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Subtle inner radial vignette ensuring zero bright edge seam */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 74% 72% at 50% 50%, transparent 48%, #050507 96%)',
            }}
          />
        </div>

        {/* Bottom & top measured contrast scrims so white typography stays effortlessly legible */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#050507]/85 via-[#050507]/35 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[44vh] bg-gradient-to-t from-[#050507] via-[#050507]/88 to-transparent"
        />

        {/* Subtle bottom-left / bottom-right optical framing coordinates */}
        <div className="pointer-events-none hidden sm:flex absolute bottom-7 left-8 lg:left-10 items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-[#8E929B]">
          <span>NIT Agartala</span>
          <span aria-hidden="true" className="text-white/25">·</span>
          <span>Electrical Engineering</span>
        </div>

        {/* Beat 1: 0% – 30% (Exploded layers) */}
        <div
          ref={beatOneRef}
          className="absolute inset-x-0 bottom-[7vh] sm:bottom-[8vh] px-6 sm:px-10 text-center flex flex-col items-center will-change-transform"
        >
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.16em] text-[#E09F5A] mb-2.5">
            01 · The Thesis
          </p>
          <h1 className="font-display font-bold text-[#F4F4F0] text-[clamp(1.8rem,3.6vw,3.3rem)] leading-[1.08] tracking-[-0.03em] max-w-4xl">
            Most people pick a side.
            <br />
            <span className="text-[#A4A8B2]">Silicon or stories.</span>
          </h1>
          <div className="mt-5 flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#8E929B]">
            <span>Scroll to assemble</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#E09F5A]" aria-hidden="true" />
          </div>
        </div>

        {/* Beat 2: 35% – 68% (Layers converging) */}
        <div
          ref={beatTwoRef}
          style={{ opacity: 0, transform: 'translate3d(0, 24px, 0)' }}
          className="absolute inset-x-0 bottom-[8.5vh] sm:bottom-[10vh] px-6 sm:px-10 text-center flex flex-col items-center will-change-transform"
        >
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.16em] text-[#8AB4D6] mb-2.5">
            02 · Convergence
          </p>
          <h2 className="font-display font-bold text-[#F4F4F0] text-[clamp(1.85rem,3.6vw,3.25rem)] leading-[1.1] tracking-[-0.03em] max-w-4xl">
            I work where systems meet people.
          </h2>
        </div>

        {/* Beat 3: 75% – 100% (Fully assembled hardware lockup) */}
        <div
          ref={beatThreeRef}
          style={{ opacity: 0, transform: 'translate3d(0, 20px, 0)' }}
          className="absolute inset-x-0 bottom-[6.5vh] sm:bottom-[7.5vh] px-6 sm:px-10 text-center flex flex-col items-center will-change-transform"
        >
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.16em] text-[#E09F5A] mb-2">
            03 · Assembled
          </p>
          <h2 className="font-display font-extrabold text-[#F4F4F0] text-[clamp(2.1rem,4.4vw,4rem)] leading-[1.02] tracking-[-0.035em]">
            Sarthak Mehrishi
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-[#A4A8B2] tracking-wide max-w-xl">
            <span>Hardware Systems</span>
            <span aria-hidden="true" className="mx-2.5 text-white/25">·</span>
            <span>Product &amp; Growth</span>
            <span aria-hidden="true" className="mx-2.5 text-white/25">·</span>
            <span>Cinema</span>
          </p>
          <a
            href="#reels"
            className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#F4F4F0] border-b border-[#E09F5A]/70 pb-1 hover:text-[#E09F5A] transition-colors"
          >
            <span>Watch Launch Reels</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Right-edge hero assembly rail */}
        <div
          aria-hidden="true"
          className="hidden sm:flex absolute right-5 lg:right-7 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-2 pointer-events-none"
        >
          <span
            ref={progressLabelRef}
            className="font-mono text-[10px] text-[#8E929B] tabular-nums"
          >
            000%
          </span>
          <div className="relative h-24 w-px bg-white/[0.12] overflow-hidden">
            <div
              ref={progressRailRef}
              className="w-full h-full bg-[#E09F5A] origin-top"
              style={{ transform: 'scaleY(0)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
