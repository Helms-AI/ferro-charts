/** Turns terminal colour codes into elements. Blocks get a little lighter and words much lighter, so that both stay readable. */
export function terminalNodes(text: string): DocumentFragment {
  const page = document.createDocumentFragment();
  let color = '', bold = false;
  for (const part of text.split(/(\x1b\[[\d;]*m)/)) {
    const code = /^\x1b\[([\d;]*)m$/.exec(part)?.[1];
    if (code === undefined) {
      if (!part) continue;
      const span = document.createElement('span');
      span.textContent = part;
      if (bold) span.style.fontWeight = '600';
      if (color) span.style.color = `color-mix(in oklab, ${color}, #fff ${/[A-Za-z0-9]/.test(part) ? 62 : 34}%)`;
      page.append(span);
      continue;
    }
    const numbers = code.split(';').map(Number);
    if (code === '0' || code === '') { color = ''; bold = false; }
    else if (numbers[0] === 1) bold = true;
    else if (numbers[0] === 38 && numbers[1] === 2) color = `rgb(${numbers.slice(2, 5).join(' ')})`;
  }
  return page;
}
