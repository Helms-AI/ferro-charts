/** The six numbers that every live part of the page shows. */
export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
export const MOST = 40;

type Listener = (cups: readonly number[]) => void;
const cups: number[] = [12, 18, 15, 21, 34, 6];
const listeners = new Set<Listener>();

export function onCups(listener: Listener): void {
  listeners.add(listener);
  listener(cups);
}

export function setCups(day: number, value: number): void {
  if (!Number.isFinite(value) || day < 0 || day >= cups.length) return;
  cups[day] = Math.round(Math.min(MOST, Math.max(0, value)));
  for (const listener of listeners) listener(cups);
}
