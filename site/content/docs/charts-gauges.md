# Gauges

One number at a glance.

## Radial gauge

Show how full something is, with a warning level.

<div data-chart="radial"></div>

```ferro
let base: ChartBase = ChartBase.new("radial", "Oven space")
    .with_subtitle("Warning at 70%")
    .with_dimensions(240u32, 200u32)
RadialGauge.new(base, 74u32, 100u32, 70u32, 90u32, "%", "Full")
```

## Linear gauge

Show progress toward a target in one line.

<div data-chart="linear"></div>

```ferro
let base: ChartBase = ChartBase.new("linear", "Orders ready on time")
    .with_subtitle("Goal: 90%")
    .with_dimensions(420u32, 96u32)
LinearGauge.new(base, 86u32, 100u32, 90u32, 75u32, 50u32, "%", "On time")
```

## Arc gauge

Show a level on a half circle.

<div data-chart="arc-gauge"></div>

```ferro
let base: ChartBase = ChartBase.new("arc-gauge", "Fridge space")
    .with_subtitle("Warning at 65%")
    .with_dimensions(240u32, 200u32)
ArcGauge.new(base, 68u32, 100u32, 65u32, 85u32, "%", "Used")
```

## Circular gauge

Show a share as a closed ring.

<div data-chart="circ-gauge"></div>

```ferro
let base: ChartBase = ChartBase.new("circ-gauge", "Tables booked")
    .with_subtitle("Saturday")
    .with_dimensions(240u32, 200u32)
CircularGauge.new(base, 84u32, 100u32, 72u32, ChartTone.Info, "Booked")
```

## Radial bars

Compare a few shares as rings.

<div data-chart="radial-bar"></div>

```ferro
let base: ChartBase = ChartBase.new("radial-bar", "Ready for opening day")
    .with_subtitle("Four jobs")
    .with_dimensions(420u32, 220u32)
let rb: RadialBarChart = RadialBarChart.new(base)
rb.rings.push(RadialRing { label: "Ovens", pct: 100u32, tone: ChartTone.Success })
rb.rings.push(RadialRing { label: "Staff", pct: 94u32, tone: ChartTone.Accent })
rb.rings.push(RadialRing { label: "Menu", pct: 88u32, tone: ChartTone.Info })
rb.rings.push(RadialRing { label: "Signs", pct: 76u32, tone: ChartTone.Warning })
rb
```

The bakery and its numbers are made up. Each block of code made the picture above it, with this site’s colours. Call `render_svg_html()`, `render_tui_ansi()` or `render_ir_json()` on the result.
