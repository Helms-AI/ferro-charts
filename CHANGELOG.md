# Changelog

All notable changes to `Helms-AI/ferro-charts` will be documented in this file.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/).

## [Unreleased]
### Added
- Complete pure-Ferro `@ferro/charts@1` data visualization suite (`src/charts/`): `base`, `sparkline`, `line_chart`, `bar_chart`, `donut_chart`, `gauges` (`RadialGauge` & `LinearGauge`), `treemap`, and `heatmap`, all supporting SVG+HTML (zero JS), TUI ANSI, and RFC-8259 IR JSON.
- Standalone Precision Workstation gallery CLI (`examples/charts_gallery/`) supporting `--mode html|tui|ir|audit`, `--theme`, and `--out`.
- Comprehensive TDD and performance test suite (`tests/charts_tests.ferro`) verifying positive, adversarial, XSS, IR JSON, and 7-chart dashboard render latency (`<= 25 us`).

## [0.1.0] - 2026-12-29
### Added
- Initial pure-Ferro `@ferro/charts@1` standalone data-visualization repository scaffolding with GitFlow, Rulebook `ferro-hub`, and centralized CI.
