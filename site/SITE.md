# The Ferro Charts website

`npm install`, then `npm run dev` to work on it, or `npm run build` for the finished files in `dist/`.

- `index.html` is the front page. `content/docs/` holds the documentation.
- `content/charts/` holds charts that Ferro Charts 0.5.1 wrote. `src/library.css` and `src/themes.css` are its own styles. Do not edit them.
- `src/charts.css` gives those charts the Ferro colours.
- `public/wasm/live.wasm` is the library, compiled from `ferro/live.ferro`. `content/docs/browser.md` says how.
- The design system is “Ferro” in Ferro Designer. Its values are in `src/tokens.css`.
