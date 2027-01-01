# Charts of spread

How values are spread, and how they relate.

## Histogram

Show how often each range of values occurs.

<div data-chart="histogram"></div>

```ferro
let base: ChartBase = ChartBase.new("histogram", "How long people wait")
    .with_subtitle("1,000 customers, in minutes")
    .with_dimensions(400u32, 220u32)
let hg: HistogramChart = HistogramChart.new(base, "people", ChartTone.Info, 2u32, 4u32)
hg.bins.push(HistogramBin { range_label: "0-1", count: 85u64 })
hg.bins.push(HistogramBin { range_label: "1-2", count: 240u64 })
hg.bins.push(HistogramBin { range_label: "2-3", count: 360u64 })
hg.bins.push(HistogramBin { range_label: "3-4", count: 195u64 })
hg.bins.push(HistogramBin { range_label: "4-5", count: 85u64 })
hg.bins.push(HistogramBin { range_label: "5+", count: 35u64 })
hg
```

## Box plot

Show the middle, the spread and the extremes of each group.

<div data-chart="boxplot"></div>

```ferro
let base: ChartBase = ChartBase.new("boxplot", "How long people wait")
    .with_subtitle("Minutes, by time of day")
    .with_dimensions(400u32, 220u32)
let bp: BoxPlotChart = BoxPlotChart.new(base, "min")
bp.groups.push(BoxPlotGroup { label: "Morning", min: 8i64, q1: 12i64, median: 16i64, q3: 21i64, max: 28i64, has_outlier: true, outlier: 36i64, tone: ChartTone.Info })
bp.groups.push(BoxPlotGroup { label: "Noon", min: 14i64, q1: 20i64, median: 26i64, q3: 33i64, max: 42i64, has_outlier: false, outlier: 0i64, tone: ChartTone.Accent })
bp.groups.push(BoxPlotGroup { label: "Evening", min: 10i64, q1: 15i64, median: 19i64, q3: 24i64, max: 31i64, has_outlier: true, outlier: 44i64, tone: ChartTone.Success })
bp
```

## Scatter

Show whether two values move together.

<div data-chart="scatter"></div>

```ferro
let base: ChartBase = ChartBase.new("scatter", "Warm days sell cold drinks")
    .with_subtitle("One dot is one day")
    .with_dimensions(400u32, 220u32)
let sc: ScatterChart = ScatterChart.new(base, "Temperature (°C)", "Cold drinks sold", true)
sc.points.push(ScatterPoint { label: "Mon", x: 12i64, y: 18i64, radius: 7u32, tone: ChartTone.Accent })
sc.points.push(ScatterPoint { label: "Tue", x: 16i64, y: 30i64, radius: 7u32, tone: ChartTone.Success })
sc.points.push(ScatterPoint { label: "Wed", x: 21i64, y: 38i64, radius: 7u32, tone: ChartTone.Info })
sc.points.push(ScatterPoint { label: "Thu", x: 25i64, y: 57i64, radius: 7u32, tone: ChartTone.Info })
sc.points.push(ScatterPoint { label: "Fri", x: 30i64, y: 70i64, radius: 7u32, tone: ChartTone.Warning })
sc
```

## Bubble

Add a third value to a scatter chart as the size of each dot.

<div data-chart="bubble"></div>

```ferro
let base: ChartBase = ChartBase.new("bubble", "Four shops compared")
    .with_subtitle("The size is the floor area")
    .with_dimensions(400u32, 220u32)
let bb: BubbleChart = BubbleChart.new(base, "Customers an hour", "Wait (min)", "m2")
bb.bubbles.push(BubbleDatum { label: "North", x: 42i64, y: 12i64, size: 16u64, tone: ChartTone.Success })
bb.bubbles.push(BubbleDatum { label: "South", x: 68i64, y: 19i64, size: 32u64, tone: ChartTone.Info })
bb.bubbles.push(BubbleDatum { label: "Market", x: 95i64, y: 28i64, size: 64u64, tone: ChartTone.Accent })
bb.bubbles.push(BubbleDatum { label: "Harbour", x: 24i64, y: 44i64, size: 48u64, tone: ChartTone.Warning })
bb
```

## Heatmap

Show a table of numbers as colour.

<div data-chart="heatmap"></div>

```ferro
let base: ChartBase = ChartBase.new("heatmap", "Customers through the week")
    .with_subtitle("Per hour")
    .with_dimensions(400u32, 220u32)
let hm: Heatmap = Heatmap.new(base, ChartTone.Accent)
hm.col_labels.push("Mon"); hm.col_labels.push("Tue"); hm.col_labels.push("Wed")
hm.col_labels.push("Thu"); hm.col_labels.push("Fri")
hm.row_labels.push("Morning"); hm.row_labels.push("Noon"); hm.row_labels.push("Evening")
hm.cells.push(4u32); hm.cells.push(11u32); hm.cells.push(16u32); hm.cells.push(9u32); hm.cells.push(14u32)
hm.cells.push(12u32); hm.cells.push(19u32); hm.cells.push(20u32); hm.cells.push(15u32); hm.cells.push(18u32)
hm.cells.push(0u32); hm.cells.push(5u32); hm.cells.push(8u32); hm.cells.push(13u32); hm.cells.push(6u32)
hm.max_val = 20u32
hm
```

The bakery and its numbers are made up. Each block of code made the picture above it, with this site’s colours. Call `render_svg_html()`, `render_tui_ansi()` or `render_ir_json()` on the result.
