import type { FilterOption, ProjectItem } from '../data/portfolio';

/** Clamp a numeric value strictly inside [min, max]. */
export function clamp(value: number, min: number, max: number): number {
  if (min > max) return min;
  return Math.min(max, Math.max(min, value));
}

/** Smooth linear interpolation helper used inside rAF video scrub loop. */
export function lerp(current: number, target: number, factor: number): number {
  const t = clamp(factor, 0, 1);
  return current + (target - current) * t;
}

/**
 * Compute normalized scroll progress (0..1) inside a sticky scroll container.
 * `scrollY` is window scroll offset, `containerTop` is element top in document coordinates,
 * `containerHeight` is total height of sticky outer container, and `viewportHeight` is `window.innerHeight`.
 */
export function computeStickyProgress(
  scrollY: number,
  containerTop: number,
  containerHeight: number,
  viewportHeight: number
): number {
  const scrollableDistance = Math.max(1, containerHeight - viewportHeight);
  return clamp((scrollY - containerTop) / scrollableDistance, 0, 1);
}

export interface BeatVisibility {
  opacity: number;
  translateY: number;
}

/**
 * Compute opacity and subtle vertical translate for a scroll-choreographed hero beat.
 * Ramps in over `[start, start + fadeIn]`, holds at 1, and fades out over `[end - fadeOut, end]`.
 * If `holdAtEnd` is true, the beat stays fully visible once faded in (final hero lockup).
 */
export function computeBeatState(
  progress: number,
  start: number,
  end: number,
  options?: { fadeIn?: number; fadeOut?: number; holdAtEnd?: boolean; maxOffset?: number }
): BeatVisibility {
  const p = clamp(progress, 0, 1);
  const fadeIn = options?.fadeIn ?? 0.08;
  const fadeOut = options?.fadeOut ?? 0.08;
  const holdAtEnd = options?.holdAtEnd ?? false;
  const maxOffset = options?.maxOffset ?? 20;

  if (p < start) {
    return { opacity: 0, translateY: maxOffset };
  }

  if (p > end && !holdAtEnd) {
    return { opacity: 0, translateY: -maxOffset };
  }

  let opacity = 1;
  let translateY = 0;

  if (start > 0 && p < start + fadeIn) {
    const t = clamp((p - start) / Math.max(0.001, fadeIn), 0, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    opacity = eased;
    translateY = (1 - eased) * maxOffset;
  } else if (start === 0 && p < fadeIn) {
    // Beat 1 starts fully visible at 0 so first paint has immediate conviction.
    opacity = 1;
    translateY = 0;
  }

  if (!holdAtEnd && p > end - fadeOut) {
    const t = clamp((p - (end - fadeOut)) / Math.max(0.001, fadeOut), 0, 1);
    const eased = t * t;
    opacity = Math.min(opacity, 1 - eased);
    translateY = -eased * maxOffset;
  }

  return {
    opacity: clamp(opacity, 0, 1),
    translateY: Math.round(translateY * 100) / 100,
  };
}

/** Determine active beat index (0, 1, or 2) for clean accessibility/indicator state. */
export function getActiveHeroBeat(progress: number): 0 | 1 | 2 {
  const p = clamp(progress, 0, 1);
  if (p < 0.34) return 0;
  if (p < 0.72) return 1;
  return 2;
}

/** Map scroll progress to target video timestamp, slightly inset from EOF to avoid black frame flicker. */
export function progressToVideoTime(progress: number, durationSec: number): number {
  if (!Number.isFinite(durationSec) || durationSec <= 0) return 0;
  const safeDuration = Math.max(0, durationSec - 0.04);
  return clamp(progress, 0, 1) * safeDuration;
}

/** Filter archive entries by selected lens. */
export function filterProjects(projects: ProjectItem[], filter: FilterOption): ProjectItem[] {
  if (filter === 'ALL') return projects;
  return projects.filter((project) => project.category === filter);
}

/** Extract an 11-character YouTube video ID from youtu.be or youtube.com URLs. */
export function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'youtu.be') {
      const id = parsed.pathname.slice(1).split('/')[0];
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      const v = parsed.searchParams.get('v');
      if (v && /^[A-Za-z0-9_-]{11}$/.test(v)) return v;
      const parts = parsed.pathname.split('/');
      const embedIdx = parts.findIndex((p) => p === 'embed' || p === 'shorts');
      if (embedIdx >= 0 && parts[embedIdx + 1] && /^[A-Za-z0-9_-]{11}$/.test(parts[embedIdx + 1])) {
        return parts[embedIdx + 1];
      }
    }
  } catch {
    return null;
  }
  return null;
}

/** Build a clean privacy-enhanced YouTube embed URL for in-app cinema lightbox playback. */
export function buildYouTubeEmbedUrl(url: string): string | null {
  const id = extractYouTubeId(url);
  if (!id) return null;
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;
}

