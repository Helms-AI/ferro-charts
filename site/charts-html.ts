import { readFileSync } from 'node:fs';
import { join } from 'node:path';

interface Chart { readonly id: string; readonly name: string; readonly use: string }
interface Family { readonly slug: string; readonly title: string; readonly summary: string; readonly charts: readonly Chart[] }

/** Puts the charts that the library wrote into the page, so that they show without JavaScript. */
export function withCharts(root: string, html: string): string {
  const folder = join(root, 'content/charts');
  // A chart can be on a page twice, and its id would clash with the heading's.
  const chart = (id: string): string => readFileSync(join(folder, `${id}.html`), 'utf8').replace(/^(<figure class="[^"]*") id="[^"]*"/, '$1');
  return html
    .replace('<div data-families></div>', () => {
      const families = JSON.parse(readFileSync(join(folder, 'index.json'), 'utf8')) as readonly Family[];
      return families.map(family => `<section class="family" id="family-${family.slug}" data-family="${family.slug}"><h3>${family.title}</h3><ul>${family.charts.map(item =>
        `<li>${chart(item.id)}<a href="docs/charts-${family.slug}/#${item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}">${item.name}</a><p>${item.use}</p></li>`).join('')}</ul></section>`).join('');
    })
    .replace(/<div data-chart="([\w-]+)"><\/div>/g, (_all, id: string) => `<div class="sample">${chart(id)}</div>`);
}
