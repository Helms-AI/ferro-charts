---
description: "Repository scope, Atomic Design layout, boundaries, and verification gates for Helms-AI/ferro-charts."
mode: always
priority: 50
---

# Repo Scope: `Helms-AI/ferro-charts` (Pure-Ferro Atomic Data Visualization Engine)

- **Owns:** Zero-vtable, 100% pure-Ferro Atomic Design data visualization primitives (`@ferro/charts@1`) parameterized by Layer 0 `Helms-AI/ferro-theme` (`@ferro/theme@2`):
  - `src/charts/core/`: `base.ferro`, `renderer.ferro`, `formatters.ferro`, `export.ferro`, `version.ferro`
  - `src/charts/atoms/`: 10 theme-parameterized chart atoms (1 component per `.ferro` file, zero hardcoded `#RRGGBB` hex literals)
  - `src/charts/molecules/`: 9 chart molecules (`chart_legend`, `sparkline`, split `radial_gauge` & `linear_gauge`, `arc_gauge`, `circular_gauge`, `bullet_chart`, `barcode_svg`, `qrcode_svg`)
  - `src/charts/organisms/{cartesian,radial,hierarchical,flow,statistical,geospatial}/`: 30 domain chart organisms (1 per file)
  - `src/charts/templates/`: 3 reusable chart layout templates (`kpi_strip_template`, `analytics_grid_template`, `comparison_board_template`)
  - `src/charts/pages/`: 2 wired visualization pages (`charts_gallery_page`, `telemetry_overview_page`)
- **Excludes:** Zero compiler/runtime code (`Helms-AI/ferro`), zero `Helms-AI/ferro-ui` imports (strict peer to `ferro-ui` — zero cycles!), zero OS host/WebView bindings (`Helms-AI/ferro-plugger`), zero JavaScript (`<script>` forbidden in default SVG/HTML output), zero org-specific branding.
- **Naming:** Abstraction- and domain-driven naming only — zero pattern-catalog or vendor names anywhere.
- **Verification:** `ferro-architect audit-atomic --json .` (`0` violations), `node .rules/sync.mjs --check` (`inSync: true`), `ferro check --json .` (`ok: true`), and `CI=true ferro test .` (100% PASS).
