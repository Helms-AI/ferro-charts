---
description: "Repository scope, boundaries, and verification gates for Helms-AI/ferro-charts."
mode: always
priority: 50
---

# Repo Scope: `Helms-AI/ferro-charts` (Pure-Ferro Data Visualization Engine)

- **Owns:** Zero-dependency, zero-vtable pure-Ferro data visualization primitives (`@ferro/charts@1`): `Sparkline`, `LineChart`/`AreaChart`, `BarChart`, `DonutChart`/`PieChart`, `RadialGauge`/`LinearGauge`, `Treemap`, `Heatmap`, theme-token CSS (`--ui-*`), TUI ANSI sparklines/bars, SwiftUI/GTK4 IR JSON, and standalone gallery examples.
- **Excludes:** Zero compiler/runtime code (`Helms-AI/ferro`), zero core UI shell/forms (`Helms-AI/ferro-ui`), zero OS host/WebView bindings (`Helms-AI/ferro-plugger`), zero JavaScript (`<script>` forbidden in default SVG/HTML output).
- **Naming:** Abstraction- and domain-driven naming only — zero `gof`/`eip` names anywhere.
- **Verification:** `node .rules/sync.mjs --check`, `ferro check --json .`, `CI=true ferro test .`, and `<= 25 us` median SVG render budget per chart.
