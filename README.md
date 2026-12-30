# Ferro Charts (`@ferro/charts@1`)

Ultra-low-memory, zero-vtable, zero-JS, zero-`unsafe` pure-Ferro data visualization library (SVG + CSS, TUI ANSI, and RFC-8259 IR JSON) designed to compose cleanly with `Helms-AI/ferro-ui` and `Helms-AI/ferro-plugger`.

## Components

Every visualization implements `ChartRenderer` (`render_svg_html`, `render_tui_ansi`, `render_ir_json`) and inherits `ferro-ui` Precision Workstation CSS variables (`--ui-accent`, `--ui-bg-surface`, `--ui-border-subtle`, `--ui-text-primary`, `--ui-font-mono`, `--ui-radius-md`):

- **`Sparkline`** (`src/charts/sparkline.ferro`) — `Line`, `Area`, and `Bar` inline KPI sparklines + Unicode TUI blocks (`▁▂▃▄▅▆▇█`).
- **`LineChart`** (`src/charts/line_chart.ferro`) — Multi-series polylines, optional translucent area fills, Y-axis ticks/gridlines, negative-value baselines, and pure-CSS hover tooltips.
- **`BarChart`** (`src/charts/bar_chart.ferro`) — `Vertical`, `Horizontal`, `Grouped`, and `Stacked` multi-series bars with rounded corners and TUI block bars.
- **`DonutChart`** (`src/charts/donut_chart.ferro`) — Zero-trig SVG `stroke-dasharray` / `stroke-dashoffset` arcs, center KPI readout, and tabular percentage legend.
- **`RadialGauge` & `LinearGauge`** (`src/charts/gauges.ferro`) — 270-degree SVG arc gauge with threshold color bands plus BulletGraph / LinearGauge with target marker.
- **`Treemap`** (`src/charts/treemap.ferro`) — Deterministic recursive slice-and-dice proportional layout with exact fixed-point coordinates and 2px gutters (powers FerroDisk).
- **`Heatmap`** (`src/charts/heatmap.ferro`) — 5-intensity-step matrix with row/column headers, scale legend, and tooltips.
- **`TimelineChart`** (`src/charts/timeline.ferro`) — Pure SVG Gantt/schedule chart with rounded bars, progress overlay, dashed Today marker line, TUI schedule bars, and IR JSON.
- **`ScatterChart`** (`src/charts/scatter_chart.ferro`) — Scatter & bubble chart with dashed quadrant median guides, translucent bubbles, and pure-CSS tooltips.
- **`RadarChart`** (`src/charts/radar_chart.ferro`) — Spider/radar chart using a pure-integer unit-circle LUT (3–8 axes, zero `libm` trig) with concentric rings and multi-series overlays.
- **`FunnelChart`** (`src/charts/funnel_chart.ferro`) — Centered symmetric SVG trapezoid conversion funnel with step-to-step `%` readouts.
- **`CandlestickChart`** (`src/charts/candlestick_chart.ferro`) — OHLC candlesticks with bullish emerald / bearish crimson bodies, wicks, optional SMA-3 polyline, and bottom volume bars.
- **`WaterfallChart`** (`src/charts/waterfall_chart.ferro`) — Cumulative variance/latency breakdown bars with dashed connector lines and signed value labels.
- **`SankeyChart`** (`src/charts/sankey_chart.ferro`) — 3-column flow diagram with smooth cubic Bézier (`C`) translucent flow ribbons proportional to value.
- **`BoxPlotChart`** (`src/charts/boxplot_chart.ferro`) — Statistical box-and-whisker plot with IQR boxes, median bars, whiskers + caps, and optional outlier dots.
- **`BulletChart`** (`src/charts/bullet_chart.ferro`) — Compact Stephen Few KPI bullet bars with qualitative poor/satisfactory/good bands and target marker lines.
- **`SunburstChart`** (`src/charts/sunburst_chart.ferro`) — 2-ring concentric hierarchy chart with zero-trig SVG arcs and reactive `[data-feed-out="chart.segment"]` / `data-feed-value` hooks.
- **`AreaRangeChart`** (`src/charts/area_range_chart.ferro`) — Translucent p5–p95 confidence band polygon + crisp median line + peak callout.
- **`PolarAreaChart`** (`src/charts/polar_area_chart.ferro`) — Nightingale / Coxcomb variable-radius radial sectors (zero-`libm` integer LUT) with `[data-feed-out="chart.polar"]` hooks.
- **`HistogramChart`** (`src/charts/histogram_chart.ferro`) — Contiguous distribution bars with dashed vertical Mean and p95 callout markers.
- **`ChordChart`** (`src/charts/chord_chart.ferro`) — Circular cross-subsystem dependency diagram using quadratic Bézier (`Q`) chords, pure-integer LUT, and `[data-feed-out="chart.chord"]` hooks.
- **`StackedBarChart`** (`src/charts/stacked_bar_chart.ferro`) — 100%-normalized or absolute multi-series stacked columns with `[data-tip]` tooltips and `[data-feed-out="chart.stack"]` hooks.
- **`ParallelCoordsChart`** (`src/charts/parallel_coords_chart.ferro`) — Multi-axis normalized performance comparison with translucent polylines and vertex tooltips.
- **`StreamGraphChart`** (`src/charts/stream_graph_chart.ferro`) — Symmetric baseline-centered stacked area river with smooth cubic Bézier (`C`) contours.
- **`MarimekkoChart`** (`src/charts/marimekko_chart.ferro`) — 2D variable-width proportional mosaic with largest-remainder 100% rounding and `[data-feed-out="chart.mekko"]` hooks.
- **`SlopeChart`** (`src/charts/slope_chart.ferro`) — 2-column before/after slope comparison lines with endpoint dots and delta tooltips.
- **`DumbbellChart`** (`src/charts/dumbbell_chart.ferro`) — Horizontal barbell gap chart showing baseline → optimized reductions with signed `%` callouts.
- **`LollipopChart`** (`src/charts/lollipop_chart.ferro`) — Ranked minimal horizontal stem-and-dot comparison chart with right-aligned tabular readouts.
- **`RadialBarChart`** (`src/charts/radial_bar_chart.ferro`) — Concentric radial progress rings (`stroke-dasharray`, zero `libm`) with `[data-feed-out="chart.radial"]` hooks.
- **`DotMatrixChart`** (`src/charts/dot_matrix_chart.ferro`) — 10×10 proportional 100-unit dot-matrix waffle chart with largest-remainder normalization.
- **`ArcGauge`** (`src/charts/arc_gauge.ferro`) — Open 240° arc KPI gauge with threshold track segments and centered readout.
- **`CircularGauge`** (`src/charts/circular_gauge.ferro`) — 360° dual-track circular ring telemetry gauge with center percentage & sub-label.
- **`PyramidChart`** (`src/charts/pyramid_chart.ferro`) — Stacked proportional trapezoid/triangle hierarchy chart with right-aligned value labels.
- **`BubbleChart`** (`src/charts/bubble_chart.ferro`) — 3-variable `(x, y, size)` scatter-bubble SVG chart with translucent fills and gridlines.
- **`BarcodeSvg`** (`src/charts/barcode_svg.ferro`) — Deterministic Code-128 linear barcode SVG renderer with quiet zone and tabular code caption.
- **`QrCodeSvg`** (`src/charts/qrcode_svg.ferro`) — Deterministic 21×21 Version-1 2D matrix QR code SVG renderer with 7×7 corner finder patterns and timing tracks.
- **`GeoMapSvg`** (`src/charts/geo_map_svg.ferro`) — Pure-SVG regional world/continent map with stylized landmasses, interactive telemetry pins, and `[data-feed-out="chart.geo"]` hooks.
- **Export (`src/charts/export.ferro`)** — RFC-4180 formula-safe CSV (`export_chart_csv`) and standalone self-contained SVG XML (`export_standalone_svg`), plus `--mode csv` CLI verb.

## Verification & Gallery CLI

```sh
ferro check --json .
CI=true ferro test .
ferro build --plugger examples/charts_gallery/plugger.lock examples/charts_gallery/main.ferro -o /tmp/ferro-charts-gallery
/tmp/ferro-charts-gallery --mode audit
/tmp/ferro-charts-gallery --mode fragment --out /tmp/charts-fragment.html
/tmp/ferro-charts-gallery --mode html --theme ferro --out /tmp/charts-dark.html
/tmp/ferro-charts-gallery --mode html --theme ferro-light --out /tmp/charts-light.html
/tmp/ferro-charts-gallery --mode tui
/tmp/ferro-charts-gallery --mode ir
```
