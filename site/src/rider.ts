import { MOST, onCups } from './data';
import { reducedMotion } from './motion';

type Pose = 'stand' | 'brace' | 'cheer';

/** The worker rides the highest bar. It braces while the bar moves, and cheers when it has gone up. */
export function startRider(): void {
  const track = document.querySelector<HTMLElement>('.track'), rider = track?.querySelector<HTMLElement>('.rider');
  if (!track || !rider) return;
  let last: number | null = null, from = 0, timer = 0;
  const pose = (next: Pose): void => { track.dataset['pose'] = next; };
  onCups(cups => {
    const value = Math.max(...cups), day = cups.indexOf(value), moved = last !== null && (value !== last || String(day) !== rider.style.getPropertyValue('--day'));
    rider.style.setProperty('--day', String(day));
    rider.style.setProperty('--v', String(value));
    if (!moved) { last = value; return; }
    if (track.dataset['pose'] !== 'brace') from = last ?? value;
    last = value;
    clearTimeout(timer);
    pose(reducedMotion.matches ? 'stand' : 'brace');
    timer = window.setTimeout(() => {
      const proud = value === MOST || value > from;
      pose(proud ? 'cheer' : 'stand');
      if (proud && value !== MOST) timer = window.setTimeout(() => pose('stand'), 1600);
    }, 420);
  });
}
