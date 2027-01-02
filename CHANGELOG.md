# Changelog

All notable changes to `Helms-AI/ferro-charts` will be documented in this file.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.5.3] - 2027-01-02

### Changed
- Updated Ferro Theme from `v0.6.1` to `v0.7.1`. Version 0.7.1 fixes a crash in native apps that use a theme style file.
- Published under the MIT License.

## [0.5.2] - 2027-01-02
### Fixed
- Accent-colored header metrics are readable in the dark `ferro` theme. They use `--ui-accent-text`, and fall back to `--ui-accent` in a host with an older theme. Chart series colors are unchanged.
- A chart card with its own theme sets `--ui-accent-text` next to `--ui-accent`, so it does not inherit the host's value.
- `ChartBase.with_theme` retains the supplied tokens for custom themes and patched built-ins. Switching by ID clears the snapshot and keeps explicit overrides.
- SVG cards and ANSI series use the supplied chart palette, including colors that differ from the UI accent.

### Changed
- Updated Ferro Theme to `v0.6.1`. The published Midnight example is used to check portable theme snapshots.
- This library is checked, tested and released with `ferro-kit` and the shared pipeline, like every other Ferro repository.

## [0.5.1] - 2026-12-31
### Added
- **Library Subdir Package Manifest (`src/charts/package.ferro`):** Added canonical `Package` manifest directly inside `src/charts/` (omitting `src`, `caps: []`, `theme` pinned to `github:Helms-AI/ferro-theme` tag `v0.3.1`) so consumers reference `.Git { url: "github:Helms-AI/ferro-charts", tag: "v0.5.1", path: "src/charts" }` with zero `examples/` or `tests/` bleed while keeping root `workspace.ferro` intact.

### Changed
- Bumped `Helms-AI/ferro-theme` CI dependency pin in `.github/workflows/ferro.yml` from `v0.2.0` to `v0.3.1` and updated lockstep version metadata (`VERSION`, `src/charts/core/version.ferro`, `tests/version_tests.ferro`, `README.md`) to `0.5.1`.

## [0.5.0] - 2026-12-30
### Added
- **Standalone Layer 0 Theme Engine Integration (`Helms-AI/ferro-theme@v0.2.0`, `@ferro/theme@2`):** Wired `workspace.ferro` directly to `../ferro-theme/src/theme` (strictly peer to `ferro-ui`, zero cycles!), extended `ChartBase` with `ThemeTokens` + `AtomThemeOverride` (`.with_theme`, `.with_theme_id`, `.with_override`), upgraded TUI output from 16-color escapes to 24-bit TrueColor ANSI (`chart_tone_truecolor_ansi` / `push_ansi_fg`), and emitted scoped `--ui-chart-*` variables + `"theme"` IR metadata.
- **10 Theme-Parameterized Chart Atoms (`src/charts/atoms/`):** `ChartFrame`, `ChartHeader`, `ChartGrid`, `ChartAxis`, `ChartLegendItem`, `ChartSwatch`, `ChartTooltip`, `ChartEmptyState`, `ChartReferenceLine`, and `ChartSparkGlyph` (strictly 1 atom per `.ferro` file, zero hardcoded `#RRGGBB` literals).
- **Atomic Design Directory Layout (`src/charts/{core,atoms,molecules,organisms,templates,pages}/`):** Split bundled `gauges.ferro` into `molecules/radial_gauge.ferro` and `molecules/linear_gauge.ferro`, added `molecules/chart_legend.ferro`, organized all 30 chart organisms into `organisms/{cartesian,radial,hierarchical,flow,statistical,geospatial}/`, added 3 reusable layout templates (`KpiStripTemplate`, `AnalyticsGridTemplate`, `ComparisonBoardTemplate`), and 2 concrete wired pages (`ChartsGalleryPage`, `TelemetryOverviewPage`).
- **Centralized CI & Atomic Architecture Guard:** Upgraded `.github/workflows/ferro.yml` to `Helms-AI/ferro-workflows/.github/workflows/ferro-ci-lib.yml@v1.2.0` (`ferro-version: "0.3.0"`, `deps: "Helms-AI/ferro-theme@v0.2.0"`, `atomic-guard: true`, `architect-version: "0.5.0"`) and synced locked `ferro-hub` governance rules.
- **Atomic TDD Suite (`tests/atomic_charts_tests.ferro`):** Verifies all 10 chart atoms, `ChartLegend`, multi-theme switching (`ferro` / `paper` / `high-contrast`), TrueColor ANSI, split gauges, 3 templates, and 2 wired pages.

## [0.4.0] - 2026-12-30
### Added
- **37 Pure-Ferro SVG Visualizations & Vector Renderers (`@ferro/charts@1`):** Full clean-room enterprise visualization suite rendering all 37 charts in `~101 µs` with zero `<script>` tags, zero `libm` trig dependencies, zero `unsafe`, zero vtables, TUI ANSI output, RFC-8259 IR JSON, RFC-4180 formula-safe CSV & standalone `<svg xmlns>` export, and `42/42` TDD tests passing.
- **Wave C1 Enterprise Viz & Vector Parity (30 → 37 Visualizations):** Added `ArcGauge` (240° open arc), `CircularGauge` (360° dual-track), `PyramidChart`, `BubbleChart` (3-variable with domain padding & strict plot bounds), `BarcodeSvg` (Code-128), `QrCodeSvg` (21×21 Version-1 single-path matrix), and `GeoMapSvg` (regional continent map with interactive pins & `data-feed-out="chart.geo"`).
- **Milestone 30 Enterprise Charts:** Added `LollipopChart` (`src/charts/lollipop_chart.ferro`), `RadialBarChart` (`src/charts/radial_bar_chart.ferro`, concentric progress rings + `data-feed-out="chart.radial"`), and `DotMatrixChart` (`src/charts/dot_matrix_chart.ferro`, 10×10 100-unit waffle with largest-remainder normalization) — expanding `@ferro/charts@1` to **30 pure-Ferro enterprise visualizations** rendering in under 0.1 ms!
- `SlopeChart` (`src/charts/slope_chart.ferro`, 2-column before/after slope comparison), `DumbbellChart` (`src/charts/dumbbell_chart.ferro`, horizontal barbell gap chart with signed `%` callouts), and largest-remainder 100% exact rounding in `MarimekkoChart` — expanding `@ferro/charts@1` from 25 → **27 pure-Ferro enterprise visualizations**.
- `StreamGraphChart` (`src/charts/stream_graph_chart.ferro`, symmetric baseline-centered cubic Bézier river) and `MarimekkoChart` (`src/charts/marimekko_chart.ferro`, 2D variable-width proportional mosaic + `data-feed-out="chart.mekko"`) — expanding `@ferro/charts@1` from 23 → **25 pure-Ferro enterprise visualizations**.
- `StackedBarChart` (`src/charts/stacked_bar_chart.ferro`, 100%-normalized & absolute stacked columns + `data-feed-out="chart.stack"`) and `ParallelCoordsChart` (`src/charts/parallel_coords_chart.ferro`, multi-axis normalized polylines) — expanding `@ferro/charts@1` from 21 → 23 pure-Ferro enterprise visualizations.
- `HistogramChart` (`src/charts/histogram_chart.ferro`, contiguous bins + dashed Mean & p95 markers) and `ChordChart` (`src/charts/chord_chart.ferro`, quadratic Bézier chords + pure-integer LUT + `data-feed-out="chart.chord"`) plus distinct 6-tone `PolarAreaChart` palette — expanding `@ferro/charts@1` from 19 → 21 pure-Ferro enterprise visualizations.
- `AreaRangeChart` (`src/charts/area_range_chart.ferro`), `PolarAreaChart` (`src/charts/polar_area_chart.ferro`, zero-`libm` integer LUT + `data-feed-out="chart.polar"`), and `src/charts/export.ferro` (RFC-4180 formula-safe CSV + standalone `<svg xmlns>` serializer + `--mode csv` CLI) — expanding `@ferro/charts@1` from 17 → 19 pure-Ferro enterprise visualizations.
- `BoxPlotChart` (`src/charts/boxplot_chart.ferro`), `BulletChart` (`src/charts/bullet_chart.ferro`), and `SunburstChart` (`src/charts/sunburst_chart.ferro`, 2-ring concentric hierarchy with `[data-feed-out="chart.segment"]` / `data-feed-value` reactive hooks) — expanding `@ferro/charts@1` from 14 → 17 pure-Ferro enterprise visualizations.
- `CandlestickChart` (`src/charts/candlestick_chart.ferro`), `WaterfallChart` (`src/charts/waterfall_chart.ferro`), and `SankeyChart` (`src/charts/sankey_chart.ferro`) — expanding `@ferro/charts@1` from 11 → 14 pure-Ferro enterprise visualizations (HTML, `--mode fragment`, TUI ANSI, and RFC-8259 IR JSON).
- `ScatterChart` / `BubbleChart` (`src/charts/scatter_chart.ferro`), `RadarChart` / `SpiderChart` (`src/charts/radar_chart.ferro`, pure-integer unit-circle LUT, zero `libm` trig), and `FunnelChart` (`src/charts/funnel_chart.ferro`) — expanding `@ferro/charts@1` to 11 pure-Ferro visualizations with `.gal-full` symmetric gallery layout.
- `TimelineChart` / Gantt (`src/charts/timeline.ferro`): 8th pure-Ferro visualization with horizontal rounded schedule bars, progress overlay, dashed vertical Today marker line, pure-CSS tooltips, TUI ANSI schedule view, and RFC-8259 IR JSON.
- Composable `--mode fragment` output in `examples/charts_gallery` and `render_charts_fragment_wrap` in `src/charts/base.ferro` (zero `<script>`, zero `<!doctype>`/`<body>` wrappers) for direct embedding inside host apps and `Ferro Forge Studio`.
- Polished `DonutChart` center KPI typography (`.fc-donut-center` at `15px`) for generous ring breathing room across dark and light themes.
- Complete pure-Ferro `@ferro/charts@1` data visualization suite (`src/charts/`): `base`, `sparkline`, `line_chart`, `bar_chart`, `donut_chart`, `gauges` (`RadialGauge` & `LinearGauge`), `treemap`, and `heatmap`, all supporting SVG+HTML (zero JS), TUI ANSI, and RFC-8259 IR JSON.
- Standalone Precision Workstation gallery CLI (`examples/charts_gallery/`) supporting `--mode html|tui|ir|audit`, `--theme`, and `--out`.
- Comprehensive TDD and performance test suite (`tests/charts_tests.ferro`) verifying positive, adversarial, XSS, IR JSON, and 7-chart dashboard render latency (`<= 25 us`).

## [0.1.0] - 2026-12-29
### Added
- Initial pure-Ferro `@ferro/charts@1` standalone data-visualization repository scaffolding with GitFlow, Rulebook `ferro-hub`, and centralized CI.
