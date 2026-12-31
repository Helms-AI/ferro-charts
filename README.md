# Ferro Charts (`@ferro/charts@1`)

Ultra-low-memory, zero-vtable, zero-JS, zero-`unsafe` pure-Ferro Atomic Design data visualization library (SVG + CSS, 24-bit TrueColor TUI ANSI, and RFC-8259 IR JSON), powered by Layer 0 **`Helms-AI/ferro-theme`** (`@ferro/theme@2`) and strictly peer to `Helms-AI/ferro-ui` (zero cycles).

## Atomic Design Architecture (`src/charts/`)

Strictly 1 component per `.ferro` file, enforced by `ferro-architect audit-atomic --json .`:

- **`src/charts/core/`** — `base.ferro` (`ChartBase` with `ThemeTokens` + `AtomThemeOverride`, 24-bit TrueColor ANSI, shared CSS), `renderer.ferro` (`ChartRenderer`), `formatters.ferro`, `export.ferro` (RFC-4180 CSV & standalone SVG XML), `version.ferro` (`0.5.0`).
- **`src/charts/atoms/`** (10 theme-parameterized atoms, zero hardcoded `#RRGGBB` hex literals) — `ChartFrame`, `ChartHeader`, `ChartGrid`, `ChartAxis`, `ChartLegendItem`, `ChartSwatch`, `ChartTooltip`, `ChartEmptyState`, `ChartReferenceLine`, `ChartSparkGlyph`.
- **`src/charts/molecules/`** (9 molecules) — `ChartLegend`, `Sparkline`, `RadialGauge`, `LinearGauge`, `ArcGauge`, `CircularGauge`, `BulletChart`, `BarcodeSvg`, `QrCodeSvg`.
- **`src/charts/organisms/`** (30 domain organisms, 1 per file):
  - `cartesian/` — `BarChart`, `StackedBarChart`, `LineChart`, `AreaRangeChart`, `HistogramChart`, `WaterfallChart`, `CandlestickChart`, `LollipopChart`, `DumbbellChart`, `SlopeChart`, `StreamGraphChart`.
  - `radial/` — `DonutChart`, `PolarAreaChart`, `RadarChart`, `RadialBarChart`, `SunburstChart`.
  - `hierarchical/` — `Treemap`, `FunnelChart`, `PyramidChart`, `MarimekkoChart`.
  - `flow/` — `SankeyChart`, `ChordChart`, `TimelineChart`.
  - `statistical/` — `ScatterChart`, `BubbleChart`, `BoxPlotChart`, `Heatmap`, `DotMatrixChart`, `ParallelCoordsChart`.
  - `geospatial/` — `GeoMapSvg`.
- **`src/charts/templates/`** (3 reusable chart layout wireframes) — `KpiStripTemplate`, `AnalyticsGridTemplate`, `ComparisonBoardTemplate`.
- **`src/charts/pages/`** (2 concrete wired pages) — `ChartsGalleryPage`, `TelemetryOverviewPage`.

## Verification

```sh
ferro-architect audit-atomic --json .
ferro check --json .
CI=true ferro test .
node .rules/sync.mjs --check
```
