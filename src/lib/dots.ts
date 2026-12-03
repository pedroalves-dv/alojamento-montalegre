// Swipe dots on the mobile photo strip. A house can have a dozen photos, so
// only a window of five dots shows; a small dot at either end of it means there
// are more photos that way. Used for the server-rendered state and on scroll.
export type DotState = "active" | "normal" | "small" | "hidden";

const WINDOW = 5;

export function dotState(i: number, current: number, total: number): DotState {
  const start = Math.max(0, Math.min(current - 2, total - WINDOW));
  const end = Math.min(total, start + WINDOW) - 1;
  if (i < start || i > end) return "hidden";
  if (i === current) return "active";
  return (i === start && start > 0) || (i === end && end < total - 1) ? "small" : "normal";
}
