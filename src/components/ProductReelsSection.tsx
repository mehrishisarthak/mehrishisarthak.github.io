import { useEffect, useRef, useState } from 'react';
import { Loader2, Play, Volume2 } from 'lucide-react';
import { PRODUCT_REELS, type ProductReel } from '../data/portfolio';

interface ProductReelCardProps {
  reel: ProductReel;
  isActive: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
}

export function ProductReelCard({
  reel,
  isActive,
  onActivate,
  onDeactivate,
}: ProductReelCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);

  // When another reel activates, pause this video to avoid overlapping audio
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (!isActive && !el.paused) {
      el.pause();
    }
  }, [isActive]);

  // Only mount and stream the video file once the user clicks play
  const handleStart = () => {
    setIsLoaded(true);
    setIsBuffering(true);
    onActivate();
  };

  useEffect(() => {
    if (!isLoaded || !isActive) return;
    const el = videoRef.current;
    if (!el) return;
    el.muted = false;
    el.volume = 1;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Browser blocked autoplay — native controls remain visible for manual play
        setIsBuffering(false);
      });
    }
  }, [isLoaded, isActive]);

  return (
    <article
      data-testid={`product-reel-${reel.id}`}
      className="rounded-xl overflow-hidden bg-[#0F1014] border border-white/[0.08] flex flex-col"
    >
      <div className="relative aspect-[9/16] bg-[#050507] overflow-hidden">
        {!isLoaded ? (
          <>
            <img
              src={reel.posterSrc}
              alt={`${reel.brand} — ${reel.title}`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={handleStart}
              aria-label={`Play ${reel.brand} ${reel.title} with sound`}
              className="group absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#050507]/32 hover:bg-[#050507]/16 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E09F5A]"
            >
              <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#050507]/85 border border-white/25 text-[#F4F4F0] group-hover:border-[#E09F5A] group-hover:text-[#E09F5A] group-hover:scale-105 transition-all">
                <Play className="w-5 h-5 ml-0.5 fill-current" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wide text-[#F4F4F0]/92 bg-[#050507]/78 px-3 py-1 rounded-sm border border-white/12">
                <Volume2 className="w-3.5 h-3.5 text-[#E09F5A]" aria-hidden="true" />
                <span>Play with sound · {reel.duration}</span>
              </span>
            </button>
          </>
        ) : (
          <>
            <video
              ref={videoRef}
              src={reel.videoSrc}
              poster={reel.posterSrc}
              controls
              playsInline
              preload="auto"
              onLoadStart={() => setIsBuffering(true)}
              onWaiting={() => setIsBuffering(true)}
              onCanPlay={() => setIsBuffering(false)}
              onPlaying={() => setIsBuffering(false)}
              onPlay={onActivate}
              onPause={() => {
                setIsBuffering(false);
                onDeactivate();
              }}
              onEnded={() => {
                setIsBuffering(false);
                onDeactivate();
              }}
              className="w-full h-full object-cover"
            />
            {isBuffering && (
              <div
                aria-label="Loading reel video"
                className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#050507]/35"
              >
                <Loader2 className="w-7 h-7 text-[#E09F5A] animate-spin" aria-hidden="true" />
              </div>
            )}
          </>
        )}
      </div>

      <div className="p-5 flex flex-col gap-2 border-t border-white/[0.06] flex-1">
        <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-wide text-[#8E929B]">
          <span>
            <span className="text-[#E09F5A] tabular-nums">{reel.index}</span>
            <span aria-hidden="true" className="mx-2 text-white/20">·</span>
            <span>{reel.brand}</span>
          </span>
          <span className="tabular-nums">{reel.duration} · Sound</span>
        </div>
        <h3 className="font-display text-lg font-bold tracking-[-0.015em] text-[#F4F4F0]">
          {reel.title}
        </h3>
        <p className="text-[13px] text-[#C8CBD2] leading-relaxed">{reel.note}</p>
      </div>
    </article>
  );
}

export function ProductReelsSection() {
  const [activeReelId, setActiveReelId] = useState<string | null>(null);

  return (
    <section
      id="reels"
      aria-labelledby="reels-heading"
      className="relative bg-[#050507] py-20 sm:py-28 border-t border-white/[0.08] scroll-mt-16"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="space-y-3">
              <p className="font-mono text-xs tracking-[0.14em] text-[#E09F5A]">
                01. Product Reels · CalSci
              </p>
              <h2
                id="reels-heading"
                className="font-display font-bold text-[#F4F4F0] text-[clamp(2rem,3.4vw,3rem)] leading-[1.06] tracking-[-0.03em]"
              >
                Short-form launch cuts.
              </h2>
              <p className="text-sm sm:text-[15px] text-[#8E929B] leading-relaxed max-w-sm">
                Scripted, shot, edited, and mixed for CalSci&apos;s organic launch funnel — turning
                programmable hardware into high-retention product demos with sound on.
              </p>
            </div>

            <div className="pt-5 border-t border-white/[0.08] grid grid-cols-2 gap-6 max-w-xs">
              <div>
                <p className="font-display text-2xl font-bold text-[#F4F4F0] tabular-nums">116K+</p>
                <p className="font-mono text-[11px] text-[#8E929B] mt-0.5">Organic views</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#F4F4F0] tabular-nums">7</p>
                <p className="font-mono text-[11px] text-[#8E929B] mt-0.5">Reels in funnel</p>
              </div>
            </div>

            <p className="font-mono text-[11px] text-[#8E929B]/80 pt-1">
              Click any reel to stream — full video files only load on play.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {PRODUCT_REELS.map((reel) => (
                <ProductReelCard
                  key={reel.id}
                  reel={reel}
                  isActive={activeReelId === reel.id}
                  onActivate={() => setActiveReelId(reel.id)}
                  onDeactivate={() =>
                    setActiveReelId((prev) => (prev === reel.id ? null : prev))
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
