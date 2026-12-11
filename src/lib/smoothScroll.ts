let activeFrameId: number | null = null;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function smoothScrollToY(targetY: number, durationMs = 520): void {
  if (typeof window === "undefined") return;

  if (activeFrameId !== null) {
    window.cancelAnimationFrame(activeFrameId);
    activeFrameId = null;
  }

  const startY = window.scrollY;
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  );
  const clampedTarget = Math.max(0, Math.min(targetY, maxScroll));
  const distance = clampedTarget - startY;

  if (Math.abs(distance) < 2) return;

  const startTime = performance.now();

  function step(now: number) {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / durationMs);
    const eased = easeInOutCubic(progress);

    window.scrollTo({
      top: startY + distance * eased,
      behavior: "instant" as ScrollBehavior,
    });

    if (progress < 1) {
      activeFrameId = window.requestAnimationFrame(step);
    } else {
      activeFrameId = null;
    }
  }

  activeFrameId = window.requestAnimationFrame(step);
}

export function smoothScrollToId(id: string, offsetPx = 84): boolean {
  if (typeof window === "undefined") return false;
  const target = document.getElementById(id);
  if (!target) return false;

  const targetY =
    window.scrollY + target.getBoundingClientRect().top - offsetPx;
  smoothScrollToY(targetY);
  return true;
}

