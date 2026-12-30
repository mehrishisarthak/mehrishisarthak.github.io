import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { VIDEO_ASSETS } from '../config/videos';

const CRITICAL_IMAGES = [
  '/assets/posters/hero-start.jpg',
  '/assets/posters/hero-end.jpg',
  '/assets/posters/manifesto.jpg',
  '/assets/posters/product-reel-1.jpg',
  '/assets/posters/product-reel-2.jpg',
];

const CRITICAL_VIDEOS = [
  { url: VIDEO_ASSETS.heroSequence.src, weight: 0.45 },
  { url: VIDEO_ASSETS.manifestoPortrait.src, weight: 0.3 },
];

const IMAGES_WEIGHT = 0.18;
const FONTS_WEIGHT = 0.07;
const MAX_WAIT_MS = 6500;

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });
}

async function warmVideo(
  url: string,
  signal: AbortSignal,
  onProgress: (fraction: number) => void
): Promise<void> {
  try {
    const res = await fetch(url, { signal, cache: 'force-cache' });
    if (!res.ok || !res.body) {
      onProgress(1);
      return;
    }
    const contentLengthHeader = res.headers.get('content-length');
    const total = contentLengthHeader ? parseInt(contentLengthHeader, 10) : 0;
    const reader = res.body.getReader();
    let received = 0;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      received += value?.byteLength ?? 0;
      if (total > 0) {
        onProgress(Math.min(1, received / total));
      } else {
        onProgress(Math.min(0.95, received / (6 * 1024 * 1024)));
      }
    }
    onProgress(1);
  } catch {
    onProgress(1);
  }
}

export function SitePreloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let settled = false;
    const controller = new AbortController();

    let imagesRatio = 0;
    let fontsRatio = 0;
    const videoRatios = CRITICAL_VIDEOS.map(() => 0);

    const commitProgress = () => {
      if (settled) return;
      const vidTotal = CRITICAL_VIDEOS.reduce(
        (sum, v, idx) => sum + videoRatios[idx] * v.weight,
        0
      );
      const total = imagesRatio * IMAGES_WEIGHT + fontsRatio * FONTS_WEIGHT + vidTotal;
      setProgress((prev) => Math.max(prev, Math.round(Math.min(1, total) * 100)));
    };

    const finish = () => {
      if (settled) return;
      settled = true;
      controller.abort();
      setProgress(100);
      window.setTimeout(() => {
        setVisible(false);
        document.body.style.overflow = prevOverflow;
      }, 260);
    };

    // Safety cap so slow networks never stall entry
    const safetyTimer = window.setTimeout(finish, MAX_WAIT_MS);

    let loadedImages = 0;
    const imgTask = Promise.all(
      CRITICAL_IMAGES.map((src) =>
        preloadImage(src).then(() => {
          loadedImages += 1;
          imagesRatio = loadedImages / CRITICAL_IMAGES.length;
          commitProgress();
        })
      )
    );

    const fontTask = (
      document.fonts?.ready ? document.fonts.ready.catch(() => undefined) : Promise.resolve()
    ).then(() => {
      fontsRatio = 1;
      commitProgress();
    });

    const videoTasks = CRITICAL_VIDEOS.map((vid, idx) =>
      warmVideo(vid.url, controller.signal, (fraction) => {
        videoRatios[idx] = fraction;
        commitProgress();
      })
    );

    Promise.all([imgTask, fontTask, ...videoTasks]).then(finish);

    return () => {
      settled = true;
      controller.abort();
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio assets"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] bg-[#050507] flex flex-col items-center justify-center px-6 select-none"
        >
          <div className="w-full max-w-[300px] flex flex-col gap-5">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-display text-lg font-bold tracking-tight text-[#F4F4F0]">
                Sarthak Mehrishi
              </span>
              <span className="font-mono text-xs text-[#E09F5A] tabular-nums">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>

            <div className="h-px w-full bg-white/[0.12] overflow-hidden">
              <motion.div
                className="h-full bg-[#E09F5A] origin-left"
                animate={{ scaleX: Math.max(0.02, progress / 100) }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              />
            </div>

            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#8E929B]">
              Loading studio assets
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
