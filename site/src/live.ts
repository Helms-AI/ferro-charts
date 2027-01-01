import { onCups, setCups } from './data';
import { loadLibrary, type Form, type Library } from './library';
import { terminalNodes } from './terminal';

const isForm = (value: string | undefined): value is Form => value === 'svg' || value === 'terminal' || value === 'json';

/** The section where one set of numbers becomes any chart, in any form. */
export async function startLive(): Promise<void> {
  const box = document.querySelector<HTMLElement>('[data-live]');
  const output = box?.querySelector<HTMLElement>('[data-output]'), time = box?.querySelector<HTMLElement>('[data-time]');
  if (!box || !output || !time) return;
  const fields = [...box.querySelectorAll<HTMLInputElement>('input[type="number"]')];
  fields.forEach((field, day) => field.addEventListener('change', () => { setCups(day, field.valueAsNumber); }));
  let shown: readonly number[] = [], library: Library | null = null;

  const show = (): void => {
    if (!library) return;
    const kind = Number(box.querySelector<HTMLInputElement>('input[name="kind"]:checked')?.value ?? 0);
    const picked = box.querySelector<HTMLInputElement>('input[name="form"]:checked')?.value;
    const form: Form = isForm(picked) ? picked : 'svg';
    const { text, milliseconds } = library.draw(kind, form, shown);
    output.dataset['output'] = form;
    if (form === 'svg') output.innerHTML = text;
    else {
      const page = document.createElement('pre');
      page.tabIndex = 0;
      if (form === 'terminal') page.append(terminalNodes(text));
      else page.textContent = JSON.stringify(JSON.parse(text), null, 2);
      output.replaceChildren(page);
    }
    time.textContent = milliseconds < 0.1 ? 'less than 0.1 ms' : `${milliseconds.toFixed(1)} ms`;
  };
  onCups(cups => {
    shown = [...cups];
    fields.forEach((field, day) => { if (field !== document.activeElement || field.valueAsNumber !== cups[day]) field.value = String(cups[day]); });
    show();
  });
  box.addEventListener('change', show);
  library = await loadLibrary();
  show();
  box.dataset['ready'] = '';
}
