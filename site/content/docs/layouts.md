# Put charts together

Three layouts hold several charts as one block.

## The layouts

| Layout | Use it for |
| --- | --- |
| `KpiStripTemplate` | A row of key numbers |
| `AnalyticsGridTemplate` | A grid of charts |
| `ComparisonBoardTemplate` | Two sides to compare |

## A row of numbers

```ferro
let theme: ThemeTokens = resolve_theme_by_id("ferro")
let row: KpiStripTemplate = KpiStripTemplate.new("today", "Today", "All servers", theme)

let base: ChartBase = ChartBase.new("load", "Load")
let load: RadialGauge = RadialGauge.new(base, 62u32, 100u32, 75u32, 90u32, "%", "Busy")
row.push_slot(load.render_svg_html(), load.render_tui_ansi(), load.render_ir_json())

let page: str = row.render_svg_html()
```

A layout is a chart too: it has the same [three outputs](outputs).

Two complete pages, `ChartsGalleryPage` and `TelemetryOverviewPage`, also come with the library. They show fixed sample numbers, so use them as examples and not for your own data.
