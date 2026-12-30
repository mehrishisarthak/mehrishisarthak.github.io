import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="tab"], [role="button"], input, textarea, select, video, [data-cursor="interactive"]';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setEnabled(mediaQuery.matches);
    sync();
    mediaQuery.addEventListener?.('change', sync);
    return () => mediaQuery.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    document.documentElement.classList.add('has-custom-cursor');

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let isInteractive = false;
    let isPressed = false;
    let rafId = 0;

    const updateVisuals = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      const dotScale = isPressed ? 0.65 : isInteractive ? 0.8 : 1;
      const ringScale = isPressed ? 0.82 : isInteractive ? 1.55 : 1;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;

      dot.style.opacity = isVisible ? '1' : '0';
      ring.style.opacity = isVisible ? '1' : '0';

      ring.style.borderColor = isInteractive
        ? 'rgba(224, 159, 90, 0.9)'
        : 'rgba(244, 244, 240, 0.38)';
      ring.style.backgroundColor = isInteractive
        ? 'rgba(224, 159, 90, 0.08)'
        : 'transparent';

      rafId = window.requestAnimationFrame(updateVisuals);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        ringX = mouseX;
        ringY = mouseY;
        isVisible = true;
      }
      const target = e.target as HTMLElement | null;
      isInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
    };

    const onMouseDown = () => {
      isPressed = true;
    };

    const onMouseUp = () => {
      isPressed = false;
    };

    const onMouseLeave = () => {
      isVisible = false;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    rafId = window.requestAnimationFrame(updateVisuals);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[120]">
      <div
        ref={ringRef}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-[#F4F4F0]/40 transition-[border-color,background-color,opacity] duration-150 will-change-transform"
      />
      <div
        ref={dotRef}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#E09F5A] transition-opacity duration-150 will-change-transform"
      />
    </div>
  );
}
