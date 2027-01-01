# Charts that compare

Which one is bigger, and by how much.

## Bar

Compare amounts side by side. Bars can stand, lie, group or stack.

<div data-chart="bar"></div>

```ferro
let base: ChartBase = ChartBase.new("bar", "Loaves baked in a day")
    .with_subtitle("A weekday and a Saturday")
    .with_dimensions(400u32, 220u32)
let bc: BarChart = BarChart.new(base, BarMode.Grouped, "loaves")
bc.categories.push("Sourdough"); bc.categories.push("Rye")
bc.categories.push("Baguette"); bc.categories.push("Rolls")
let s1: ChartSeries = ChartSeries.new("Weekday", ChartTone.Info, false)
s1.values.push(120i64); s1.values.push(148i64); s1.values.push(102i64); s1.values.push(190i64)
let s2: ChartSeries = ChartSeries.new("Saturday", ChartTone.Success, false)
s2.values.push(320i64); s2.values.push(355i64); s2.values.push(275i64); s2.values.push(430i64)
bc.series.push(s1)
bc.series.push(s2)
bc
```

## Stacked bar

Compare totals and see what each one is made of.

<div data-chart="stacked"></div>

```ferro
let base: ChartBase = ChartBase.new("stacked", "What people buy")
    .with_subtitle("Share of sales by season")
    .with_dimensions(400u32, 220u32)
let sb: StackedBarChart = StackedBarChart.new(base, "sales", true)
sb.categories.push("Spring"); sb.categories.push("Summer"); sb.categories.push("Autumn"); sb.categories.push("Winter")
let s1: StackedSeries = StackedSeries.new("Bread", ChartTone.Info)
s1.values.push(40u64); s1.values.push(35u64); s1.values.push(30u64); s1.values.push(28u64)
let s2: StackedSeries = StackedSeries.new("Cakes", ChartTone.Accent)
s2.values.push(35u64); s2.values.push(40u64); s2.values.push(42u64); s2.values.push(44u64)
let s3: StackedSeries = StackedSeries.new("Drinks", ChartTone.Success)
s3.values.push(25u64); s3.values.push(25u64); s3.values.push(28u64); s3.values.push(28u64)
sb.series.push(s1); sb.series.push(s2); sb.series.push(s3)
sb
```

## Lollipop

Rank a list with less ink than bars.

<div data-chart="lollipop"></div>

```ferro
let base: ChartBase = ChartBase.new("lollipop", "Best sellers")
    .with_subtitle("One week")
    .with_dimensions(400u32, 220u32)
let lp: LollipopChart = LollipopChart.new(base, "sold")
lp.items.push(LollipopItem { label: "Sourdough", value: 420u64, tone: ChartTone.Accent })
lp.items.push(LollipopItem { label: "Croissant", value: 310u64, tone: ChartTone.Info })
lp.items.push(LollipopItem { label: "Baguette", value: 245u64, tone: ChartTone.Success })
lp.items.push(LollipopItem { label: "Rye", value: 118u64, tone: ChartTone.Warning })
lp.items.push(LollipopItem { label: "Brioche", value: 64u64, tone: ChartTone.Muted })
lp
```

## Dumbbell

Show the distance between two values for each row.

<div data-chart="dumbbell"></div>

```ferro
let base: ChartBase = ChartBase.new("dumbbell", "Loaves sold")
    .with_subtitle("A weekday and a Saturday")
    .with_dimensions(400u32, 220u32)
let db: DumbbellChart = DumbbellChart.new(base, "Weekday", "Saturday")
db.rows.push(DumbbellRow { label: "Sourdough", start_val: 120i64, end_val: 320i64, unit: "", tone: ChartTone.Success })
db.rows.push(DumbbellRow { label: "Rye", start_val: 148i64, end_val: 210i64, unit: "", tone: ChartTone.Info })
db.rows.push(DumbbellRow { label: "Rolls", start_val: 190i64, end_val: 430i64, unit: "", tone: ChartTone.Accent })
db.rows.push(DumbbellRow { label: "Baguette", start_val: 102i64, end_val: 275i64, unit: "", tone: ChartTone.Warning })
db
```

## Slope

Show who went up and who went down between two moments.

<div data-chart="slope"></div>

```ferro
let base: ChartBase = ChartBase.new("slope", "Cost of ingredients")
    .with_subtitle("Cents for one loaf")
    .with_dimensions(400u32, 220u32)
let sl: SlopeChart = SlopeChart.new(base, "2025", "2026", "ct")
sl.series.push(SlopeSeries { label: "Flour", before: 42i64, after: 58i64, tone: ChartTone.Info })
sl.series.push(SlopeSeries { label: "Butter", before: 68i64, after: 96i64, tone: ChartTone.Accent })
sl.series.push(SlopeSeries { label: "Sugar", before: 54i64, after: 44i64, tone: ChartTone.Success })
sl.series.push(SlopeSeries { label: "Eggs", before: 30i64, after: 74i64, tone: ChartTone.Warning })
sl
```

## Waterfall

Show the steps that lead from one total to the next.

<div data-chart="waterfall"></div>

```ferro
let base: ChartBase = ChartBase.new("waterfall", "From sales to profit")
    .with_subtitle("One month, in thousands")
    .with_dimensions(400u32, 220u32)
let wf: WaterfallChart = WaterfallChart.new(base, "k")
wf.steps.push(WaterfallStep { label: "Sales", delta: 48i64, is_total: true })
wf.steps.push(WaterfallStep { label: "Events", delta: 6i64, is_total: false })
wf.steps.push(WaterfallStep { label: "Flour", delta: -11i64, is_total: false })
wf.steps.push(WaterfallStep { label: "Wages", delta: -18i64, is_total: false })
wf.steps.push(WaterfallStep { label: "Rent", delta: -8i64, is_total: false })
wf.steps.push(WaterfallStep { label: "Profit", delta: 17i64, is_total: true })
wf
```

## Radar

Compare a few things across the same five to eight qualities.

<div data-chart="radar"></div>

```ferro
let base: ChartBase = ChartBase.new("radar", "Two kinds of flour")
    .with_subtitle("Scores out of 100")
    .with_dimensions(380u32, 260u32)
let rd: RadarChart = RadarChart.new(base)
rd.axes.push("Taste"); rd.axes.push("Fibre"); rd.axes.push("Rise")
rd.axes.push("Colour"); rd.axes.push("Price"); rd.axes.push("Keeps")
let s1: RadarSeries = RadarSeries.new("Rye", ChartTone.Accent)
s1.values.push(90u32); s1.values.push(95u32); s1.values.push(40u32)
s1.values.push(85u32); s1.values.push(55u32); s1.values.push(92u32)
let s2: RadarSeries = RadarSeries.new("Wheat", ChartTone.Info)
s2.values.push(70u32); s2.values.push(45u32); s2.values.push(95u32)
s2.values.push(30u32); s2.values.push(80u32); s2.values.push(50u32)
rd.series.push(s1)
rd.series.push(s2)
rd
```

## Parallel coordinates

Compare many things across several different scales.

<div data-chart="parallel"></div>

```ferro
let base: ChartBase = ChartBase.new("parallel", "Four loaves compared")
    .with_subtitle("Each line is one loaf")
    .with_dimensions(400u32, 220u32)
let pc: ParallelCoordsChart = ParallelCoordsChart.new(base)
pc.axes.push(ParallelAxis { label: "Baking", min_val: 0i64, max_val: 60i64, unit: "min" })
pc.axes.push(ParallelAxis { label: "Weight", min_val: 0i64, max_val: 1000i64, unit: "g" })
pc.axes.push(ParallelAxis { label: "Price", min_val: 0i64, max_val: 800i64, unit: "ct" })
pc.axes.push(ParallelAxis { label: "Keeps", min_val: 0i64, max_val: 10i64, unit: "d" })
let s1: ParallelSeries = ParallelSeries.new("Sourdough", ChartTone.Accent)
s1.values.push(45i64); s1.values.push(800i64); s1.values.push(650i64); s1.values.push(6i64)
let s2: ParallelSeries = ParallelSeries.new("Rye", ChartTone.Warning)
s2.values.push(55i64); s2.values.push(900i64); s2.values.push(580i64); s2.values.push(9i64)
let s3: ParallelSeries = ParallelSeries.new("Baguette", ChartTone.Info)
s3.values.push(22i64); s3.values.push(250i64); s3.values.push(190i64); s3.values.push(1i64)
let s4: ParallelSeries = ParallelSeries.new("Brioche", ChartTone.Success)
s4.values.push(30i64); s4.values.push(400i64); s4.values.push(520i64); s4.values.push(3i64)
pc.series.push(s1); pc.series.push(s2); pc.series.push(s3); pc.series.push(s4)
pc
```

## Bullet

Show a value, its target and the ranges that count as poor or good.

<div data-chart="bullet"></div>

```ferro
let base: ChartBase = ChartBase.new("bullet", "Goals for the month")
    .with_subtitle("The line is the goal")
    .with_dimensions(400u32, 220u32)
let bl: BulletChart = BulletChart.new(base)
bl.metrics.push(BulletMetric { label: "Sales", value: 88u32, target: 85u32, poor_max: 50u32, ok_max: 78u32, good_max: 100u32, unit: "%", tone: ChartTone.Success })
bl.metrics.push(BulletMetric { label: "On time", value: 92u32, target: 90u32, poor_max: 60u32, ok_max: 82u32, good_max: 100u32, unit: "%", tone: ChartTone.Info })
bl.metrics.push(BulletMetric { label: "Online", value: 74u32, target: 80u32, poor_max: 45u32, ok_max: 70u32, good_max: 100u32, unit: "%", tone: ChartTone.Warning })
bl
```

The bakery and its numbers are made up. Each block of code made the picture above it, with this site’s colours. Call `render_svg_html()`, `render_tui_ansi()` or `render_ir_json()` on the result.
