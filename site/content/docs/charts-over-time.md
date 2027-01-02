# Charts over time

How a value changes from one moment to the next.

## Line

Follow one or more values over time. Start here if you are not sure.

<div data-chart="line"></div>

```ferro
let base: ChartBase = ChartBase.new("line", "Loaves sold by hour")
    .with_subtitle("A weekday and a Saturday")
    .with_dimensions(400u32, 220u32)
let lc: LineChart = LineChart.new(base, "loaves")
lc.x_labels.push("7:00"); lc.x_labels.push("9:00"); lc.x_labels.push("11:00")
lc.x_labels.push("13:00"); lc.x_labels.push("15:00"); lc.x_labels.push("17:00")
let s1: ChartSeries = ChartSeries.new("Weekday", ChartTone.Info, true)
s1.values.push(11i64); s1.values.push(13i64); s1.values.push(17i64)
s1.values.push(15i64); s1.values.push(12i64); s1.values.push(10i64)
let s2: ChartSeries = ChartSeries.new("Saturday", ChartTone.Accent, false)
s2.values.push(38i64); s2.values.push(44i64); s2.values.push(59i64)
s2.values.push(52i64); s2.values.push(43i64); s2.values.push(36i64)
lc.series.push(s1)
lc.series.push(s2)
lc
```

## Area range

Show a likely band, such as the slowest and fastest answers, around a middle value.

<div data-chart="area-range"></div>

```ferro
let base: ChartBase = ChartBase.new("area-range", "Loaves sold by hour")
    .with_subtitle("Lowest, usual and highest")
    .with_dimensions(400u32, 220u32)
let ar: AreaRangeChart = AreaRangeChart.new(base, "loaves", ChartTone.Info)
ar.points.push(RangePoint { label: "7:00", low: 8i64, mid: 14i64, high: 28i64 })
ar.points.push(RangePoint { label: "9:00", low: 9i64, mid: 16i64, high: 34i64 })
ar.points.push(RangePoint { label: "11:00", low: 12i64, mid: 22i64, high: 48i64 })
ar.points.push(RangePoint { label: "13:00", low: 11i64, mid: 19i64, high: 42i64 })
ar.points.push(RangePoint { label: "15:00", low: 10i64, mid: 17i64, high: 36i64 })
ar
```

## Stream

Show how several shares of a whole swell and shrink.

<div data-chart="stream"></div>

```ferro
let base: ChartBase = ChartBase.new("stream", "How orders arrive")
    .with_subtitle("Orders a day")
    .with_dimensions(400u32, 220u32)
let sg: StreamGraphChart = StreamGraphChart.new(base, "orders")
sg.x_labels.push("Q1"); sg.x_labels.push("Q2"); sg.x_labels.push("Q3"); sg.x_labels.push("Q4")
let s1: StreamSeries = StreamSeries.new("Shop", ChartTone.Info)
s1.values.push(42u64); s1.values.push(58u64); s1.values.push(46u64); s1.values.push(64u64)
let s2: StreamSeries = StreamSeries.new("Online", ChartTone.Accent)
s2.values.push(30u64); s2.values.push(48u64); s2.values.push(68u64); s2.values.push(54u64)
let s3: StreamSeries = StreamSeries.new("Phone", ChartTone.Success)
s3.values.push(28u64); s3.values.push(34u64); s3.values.push(42u64); s3.values.push(52u64)
sg.series.push(s1); sg.series.push(s2); sg.series.push(s3)
sg
```

## Candlestick

Show the open, close, high and low of each period.

<div data-chart="candlestick"></div>

```ferro
let base: ChartBase = ChartBase.new("candlestick", "Price of wheat")
    .with_subtitle("Five weeks")
    .with_dimensions(400u32, 220u32)
let cs: CandlestickChart = CandlestickChart.new(base, "$", true, true)
cs.candles.push(OhlcCandle { label: "W1", open: 100i64, high: 112i64, low: 96i64, close: 108i64, volume: 420u64 })
cs.candles.push(OhlcCandle { label: "W2", open: 108i64, high: 118i64, low: 104i64, close: 115i64, volume: 580u64 })
cs.candles.push(OhlcCandle { label: "W3", open: 115i64, high: 117i64, low: 102i64, close: 105i64, volume: 640u64 })
cs.candles.push(OhlcCandle { label: "W4", open: 105i64, high: 121i64, low: 104i64, close: 119i64, volume: 710u64 })
cs.candles.push(OhlcCandle { label: "W5", open: 119i64, high: 126i64, low: 116i64, close: 124i64, volume: 530u64 })
cs
```

## Timeline

Show tasks, how long they take and how far they are.

<div data-chart="timeline"></div>

```ferro
let base: ChartBase = ChartBase.new("timeline", "Opening a second shop")
    .with_subtitle("January to April")
    .with_dimensions(400u32, 220u32)
let tl: TimelineChart = TimelineChart.new(base, 62u32)
tl.axis_labels.push("Jan"); tl.axis_labels.push("Feb")
tl.axis_labels.push("Mar"); tl.axis_labels.push("Apr")
tl.rows.push(TimelineRow { id: "t1", label: "Lease", start_pct: 0u32, span_pct: 36u32, progress_pct: 100u32, tone: ChartTone.Success, detail: "Signed" })
tl.rows.push(TimelineRow { id: "t2", label: "Ovens", start_pct: 22u32, span_pct: 48u32, progress_pct: 85u32, tone: ChartTone.Accent, detail: "Testing" })
tl.rows.push(TimelineRow { id: "t3", label: "Staff", start_pct: 46u32, span_pct: 40u32, progress_pct: 50u32, tone: ChartTone.Info, detail: "Hiring" })
tl.rows.push(TimelineRow { id: "t4", label: "Opening", start_pct: 78u32, span_pct: 22u32, progress_pct: 10u32, tone: ChartTone.Warning, detail: "Planned" })
tl
```

## Sparkline

Show the shape of a trend beside its latest number. It can be a line, an area or bars.

<div data-chart="sp-cpu"></div>

```ferro
let s: Sparkline = Sparkline.new("sp-cpu", "Customers this hour", SparkKind.Area, ChartTone.Accent)
s.value_text = "42"
s.delta_text = "3 more than an hour ago"
s.values.push(28i64); s.values.push(34i64); s.values.push(31i64); s.values.push(45i64)
s.values.push(39i64); s.values.push(52i64); s.values.push(43i64); s.values.push(42i64)
s
```

The bakery and its numbers are made up. Each block of code made the picture above it, with this site’s colours. Call `render_svg_html()`, `render_tui_ansi()` or `render_ir_json()` on the result.
