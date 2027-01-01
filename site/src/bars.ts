import { onCups, setCups } from './data';

/** The steel bars in the hero. Each one is a slider, and the highest one is hot. */
export function startBars(): void {
  const bars = [...document.querySelectorAll<HTMLElement>('[data-bar]')];
  bars.forEach((bar, day) => bar.querySelector('input')?.addEventListener('input', event => setCups(day, (event.target as HTMLInputElement).valueAsNumber)));
  onCups(cups => {
    const top = cups.indexOf(Math.max(...cups));
    bars.forEach((bar, day) => {
      const value = cups[day] ?? 0;
      bar.style.setProperty('--v', String(value));
      bar.toggleAttribute('data-hot', day === top);
      const input = bar.querySelector('input'), figure = bar.querySelector('b');
      if (input && input.valueAsNumber !== value) input.value = String(value);
      if (figure) figure.textContent = String(value);
    });
  });
}
