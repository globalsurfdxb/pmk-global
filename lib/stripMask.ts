// mask that reveals an image through horizontal strips growing upward, staggered from the bottom (from the Atelier project gallery)
export const NO_MASK = "linear-gradient(to bottom, transparent 0%, transparent 100%)";

export function stripMask(progress: number, count = 20, speed = 2) {
  const intervals: { top: number; bottom: number }[] = [];
  const step = 100 / count;
  for (let j = 0; j < count; j++) {
    const fromBottom = count - j - 1;
    const lower = (fromBottom + 1) * step;
    const upperGap = fromBottom * step - 0.1;
    const delay = (j / count) * 0.5;
    const adj = Math.max(0, Math.min(1, (progress - delay) * speed));
    if (adj <= 0) continue;
    intervals.push({ top: lower - adj * (lower - upperGap), bottom: lower });
  }
  if (!intervals.length) return NO_MASK;
  intervals.sort((a, b) => a.top - b.top);
  const merged = [{ ...intervals[0] }];
  for (let i = 1; i < intervals.length; i++) {
    const last = merged[merged.length - 1];
    if (intervals[i].top <= last.bottom) last.bottom = Math.max(last.bottom, intervals[i].bottom);
    else merged.push({ ...intervals[i] });
  }
  const stops: string[] = [];
  let cursor = 0;
  for (const m of merged) {
    const t = Math.max(0, m.top);
    const b = Math.min(100, m.bottom);
    if (t > cursor) stops.push(`transparent ${cursor.toFixed(2)}%`, `transparent ${t.toFixed(2)}%`);
    stops.push(`black ${t.toFixed(2)}%`, `black ${b.toFixed(2)}%`);
    cursor = b;
  }
  if (cursor < 100) stops.push(`transparent ${cursor.toFixed(2)}%`, "transparent 100%");
  return `linear-gradient(to bottom, ${stops.join(", ")})`;
}
