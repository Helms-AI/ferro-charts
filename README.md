# Ferro Charts (`@ferro/charts@1`)

Ultra-low-memory, zero-vtable, zero-JS, zero-`unsafe` pure-Ferro Atomic Design data visualization library (SVG + CSS, 24-bit TrueColor TUI ANSI, and RFC-8259 IR JSON), powered by Layer 0 **`Helms-AI/ferro-theme`** (`@ferro/theme@2`) and strictly peer to `Helms-AI/ferro-ui` (zero cycles).

## Atomic Design Architecture (`src/charts/`)

Strictly 1 component per `.ferro` file, which Ferro Architect checks with `ferro-ctl architecture check`:

- **`src/charts/core/`** — `base.ferro` (`ChartBase` with `ThemeTokens` + `AtomThemeOverride`, 24-bit TrueColor ANSI, shared CSS), `renderer.ferro` (`ChartRenderer`), `formatters.ferro`, `export.ferro` (RFC-4180 CSV & standalone SVG XML), `version.ferro` (`0.5.3`).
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

## Applying a theme

Pass resolved `ThemeTokens` from `@ferro/theme@2` to `ChartBase.with_theme(tokens)`. The chart keeps the full snapshot, including patches that retain a built-in ID. SVG cards and terminal marks use the same chart series colors. The HTML and IR metadata keep the theme ID.

For portable themes, validate the package with `validate_theme_package_json` and resolve the selected variant with `resolve_theme_package_snapshot`. Pass `snapshot.tokens` to the chart each time the content changes, even if the ID stays the same. The [Midnight example](examples/midnight.ferro-theme.json) comes from [Ferro Theme v0.4.0](https://github.com/Helms-AI/ferro-theme/releases/tag/v0.4.0).

```ferro
let base: ChartBase = ChartBase.new("jobs", "Jobs").with_theme(snapshot.tokens)
let chart: BarChart = BarChart.new(base, BarMode.Grouped, "jobs")
```

Use `.with_theme_id("paper")` to discard the snapshot and select a built-in theme. Either setter preserves explicit `.with_override(...)` styling. An accent override takes priority for the first chart series. A default card without a snapshot or overrides inherits the host CSS.

## Verification

```sh
ferro pkg fetch --frozen
ferro-ctl architecture check
ferro check --json .
CI=true ferro test .
node .rules/sync.mjs --check
```
