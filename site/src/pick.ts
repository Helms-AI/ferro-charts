/** Shows one family of charts at a time. Without this code the page shows them all. */
export function startFamilies(): void {
  const box = document.querySelector<HTMLElement>('[data-all]');
  if (!box) return;
  const show = (slug: string): void => {
    for (const family of box.querySelectorAll<HTMLElement>('[data-family]')) family.hidden = family.dataset['family'] !== slug;
  };
  for (const choice of box.querySelectorAll<HTMLInputElement>('input[name="family"]')) {
    choice.addEventListener('change', () => show(choice.value));
    if (choice.checked) show(choice.value);
  }
}

/** Gives the sample charts one of the library's themes. */
export function startThemes(): void {
  const box = document.querySelector<HTMLElement>('[data-themes]'), stage = box?.querySelector<HTMLElement>('[data-ferro-theme]'), code = box?.querySelector('[data-theme-name]');
  if (!box || !stage || !code) return;
  box.addEventListener('change', event => {
    if (!(event.target instanceof HTMLInputElement)) return;
    stage.dataset['ferroTheme'] = event.target.value;
    code.textContent = `"${event.target.value}"`;
  });
}
