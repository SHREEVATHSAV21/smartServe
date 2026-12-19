/**
 * Calculate actual document scroll progress as a percentage clamped between 0 and 100.
 * Safely returns 0 when the page has insufficient scroll height.
 */
export function computeScrollProgress(
  scrollY: number,
  scrollHeight: number,
  innerHeight: number
): number {
  const maxScroll = scrollHeight - innerHeight;
  if (!Number.isFinite(maxScroll) || maxScroll <= 0) {
    return 0;
  }
  const safeScrollY = Number.isFinite(scrollY) ? Math.max(0, scrollY) : 0;
  const raw = (safeScrollY / maxScroll) * 100;
  return Math.min(100, Math.max(0, raw));
}

export interface SectionVisibility {
  id: string;
  isIntersecting: boolean;
  ratio: number;
  top: number;
}

/**
 * Determine the active navigation section id from scroll position and observed section states.
 */
export function resolveActiveSection(
  sectionIds: string[],
  scrollY: number,
  scrollHeight: number,
  innerHeight: number,
  visibleMap: Record<string, { isIntersecting: boolean; ratio: number; top: number }>
): string {
  if (sectionIds.length === 0) return '';
  if (scrollY <= 80) return sectionIds[0];

  const maxScroll = Math.max(0, scrollHeight - innerHeight);
  if (maxScroll > 0 && scrollY >= maxScroll - 48) {
    return sectionIds[sectionIds.length - 1];
  }

  let bestId = '';
  let bestScore = -Infinity;

  for (const id of sectionIds) {
    const entry = visibleMap[id];
    if (!entry || !entry.isIntersecting) continue;
    // Favor sections whose top sits close to the reading line (~140px from top)
    // and have healthy visible ratio.
    const distancePenalty = Math.abs(entry.top - 140) * 0.001;
    const score = entry.ratio - distancePenalty;
    if (score > bestScore) {
      bestScore = score;
      bestId = id;
    }
  }

  if (bestId) return bestId;

  // Fallback: pick the last section whose top has passed above the header line.
  let passedId = sectionIds[0];
  for (const id of sectionIds) {
    const entry = visibleMap[id];
    if (entry && entry.top <= 180) {
      passedId = id;
    }
  }
  return passedId;
}
