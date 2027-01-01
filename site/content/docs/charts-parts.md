# Charts of parts

What a whole is made of.

## Donut

Show up to five parts, with the total in the middle.

<div data-chart="donut"></div>

```ferro
let base: ChartBase = ChartBase.new("donut", "Loaves sold this week")
    .with_subtitle("By kind")
    .with_dimensions(380u32, 200u32)
let dc: DonutChart = DonutChart.new(base, "1,840", "loaves")
dc.slices.push(DonutSlice { label: "Sourdough", value: 840u64, tone: ChartTone.Accent })
dc.slices.push(DonutSlice { label: "Baguette", value: 520u64, tone: ChartTone.Info })
dc.slices.push(DonutSlice { label: "Rolls", value: 310u64, tone: ChartTone.Success })
dc.slices.push(DonutSlice { label: "Rye", value: 170u64, tone: ChartTone.Muted })
dc
```

## Treemap

Show many parts as areas. Good for disk space and budgets.

<div data-chart="treemap"></div>

```ferro
let base: ChartBase = ChartBase.new("treemap", "Where the money goes")
    .with_subtitle("One month, $10,000")
    .with_dimensions(400u32, 220u32)
let tm: Treemap = Treemap.new(base)
tm.items.push(TreemapItem { id: "wages", label: "Wages", size_label: "$4,200", weight: 420u64, tone: ChartTone.Accent })
tm.items.push(TreemapItem { id: "rent", label: "Rent", size_label: "$2,800", weight: 280u64, tone: ChartTone.Info })
tm.items.push(TreemapItem { id: "flour", label: "Flour", size_label: "$1,600", weight: 160u64, tone: ChartTone.Success })
tm.items.push(TreemapItem { id: "power", label: "Power", size_label: "$900", weight: 90u64, tone: ChartTone.Info })
tm.items.push(TreemapItem { id: "other", label: "Other", size_label: "$500", weight: 50u64, tone: ChartTone.Muted })
tm
```

## Sunburst

Show parts inside parts, from the middle outward.

<div data-chart="sunburst"></div>

```ferro
let base: ChartBase = ChartBase.new("sunburst", "Orders by kind")
    .with_subtitle("One week")
    .with_dimensions(420u32, 220u32)
let sb: SunburstChart = SunburstChart.new(base, "1,000", "orders")
sb.nodes.push(SunburstRingNode { label: "Bread", parent_idx: -1i32, value: 520u64, tone: ChartTone.Accent })
sb.nodes.push(SunburstRingNode { label: "Cakes", parent_idx: -1i32, value: 300u64, tone: ChartTone.Info })
sb.nodes.push(SunburstRingNode { label: "Drinks", parent_idx: -1i32, value: 180u64, tone: ChartTone.Success })
sb.nodes.push(SunburstRingNode { label: "White", parent_idx: 0i32, value: 340u64, tone: ChartTone.Accent })
sb.nodes.push(SunburstRingNode { label: "Dark", parent_idx: 0i32, value: 180u64, tone: ChartTone.Warning })
sb.nodes.push(SunburstRingNode { label: "Cream", parent_idx: 1i32, value: 210u64, tone: ChartTone.Info })
sb.nodes.push(SunburstRingNode { label: "Fruit", parent_idx: 1i32, value: 90u64, tone: ChartTone.Muted })
sb.nodes.push(SunburstRingNode { label: "Coffee", parent_idx: 2i32, value: 180u64, tone: ChartTone.Success })
sb
```

## Polar area

Show parts with very different sizes around a circle.

<div data-chart="polar"></div>

```ferro
let base: ChartBase = ChartBase.new("polar", "Deliveries by month")
    .with_subtitle("Trips")
    .with_dimensions(420u32, 220u32)
let pa: PolarAreaChart = PolarAreaChart.new(base, "trips")
pa.slices.push(PolarSlice { label: "Jan", value: 35u64, tone: ChartTone.Info })
pa.slices.push(PolarSlice { label: "Feb", value: 58u64, tone: ChartTone.Success })
pa.slices.push(PolarSlice { label: "Mar", value: 84u64, tone: ChartTone.Accent })
pa.slices.push(PolarSlice { label: "Apr", value: 96u64, tone: ChartTone.Warning })
pa.slices.push(PolarSlice { label: "May", value: 44u64, tone: ChartTone.Muted })
pa.slices.push(PolarSlice { label: "Jun", value: 29u64, tone: ChartTone.Danger })
pa
```

## Marimekko

Show the size of each group and the shares inside it.

<div data-chart="marimekko"></div>

```ferro
let base: ChartBase = ChartBase.new("marimekko", "What each shop sells")
    .with_subtitle("The width is the size of the shop")
    .with_dimensions(400u32, 220u32)
let mk: MarimekkoChart = MarimekkoChart.new(base, "sales")
let c1: MekkoColumn = MekkoColumn.new("North")
c1.segments.push(MekkoSegment { label: "Bread", value: 180u64, tone: ChartTone.Accent })
c1.segments.push(MekkoSegment { label: "Cakes", value: 120u64, tone: ChartTone.Info })
c1.segments.push(MekkoSegment { label: "Drinks", value: 100u64, tone: ChartTone.Success })
let c2: MekkoColumn = MekkoColumn.new("South")
c2.segments.push(MekkoSegment { label: "Bread", value: 110u64, tone: ChartTone.Accent })
c2.segments.push(MekkoSegment { label: "Cakes", value: 90u64, tone: ChartTone.Info })
c2.segments.push(MekkoSegment { label: "Drinks", value: 50u64, tone: ChartTone.Success })
let c3: MekkoColumn = MekkoColumn.new("Market")
c3.segments.push(MekkoSegment { label: "Bread", value: 60u64, tone: ChartTone.Accent })
c3.segments.push(MekkoSegment { label: "Cakes", value: 50u64, tone: ChartTone.Info })
c3.segments.push(MekkoSegment { label: "Drinks", value: 40u64, tone: ChartTone.Success })
mk.columns.push(c1); mk.columns.push(c2); mk.columns.push(c3)
mk
```

## Dot matrix

Show shares as dots that a reader can count.

<div data-chart="dot-matrix"></div>

```ferro
let base: ChartBase = ChartBase.new("dot-matrix", "Who comes in")
    .with_subtitle("Out of 100 customers")
    .with_dimensions(420u32, 220u32)
let dm: DotMatrixChart = DotMatrixChart.new(base)
dm.categories.push(DotCategory { label: "Regulars", units: 520u64, tone: ChartTone.Accent })
dm.categories.push(DotCategory { label: "Neighbours", units: 270u64, tone: ChartTone.Info })
dm.categories.push(DotCategory { label: "Tourists", units: 140u64, tone: ChartTone.Success })
dm.categories.push(DotCategory { label: "Online", units: 70u64, tone: ChartTone.Muted })
dm
```

## Funnel

Show how many remain after each step.

<div data-chart="funnel"></div>

```ferro
let base: ChartBase = ChartBase.new("funnel", "From a visit to a cake")
    .with_subtitle("Online shop, one week")
    .with_dimensions(400u32, 220u32)
let fn_c: FunnelChart = FunnelChart.new(base)
fn_c.stages.push(FunnelStage { label: "Visited", count: 1000u64, tone: ChartTone.Info })
fn_c.stages.push(FunnelStage { label: "Chose", count: 620u64, tone: ChartTone.Accent })
fn_c.stages.push(FunnelStage { label: "Paid", count: 310u64, tone: ChartTone.Muted })
fn_c.stages.push(FunnelStage { label: "Collected", count: 290u64, tone: ChartTone.Success })
fn_c
```

## Pyramid

Show levels, from a small top to a wide base.

<div data-chart="pyramid"></div>

```ferro
let base: ChartBase = ChartBase.new("pyramid", "Members of the bread club")
    .with_subtitle("People at each level")
    .with_dimensions(400u32, 220u32)
let py: PyramidChart = PyramidChart.new(base, "people")
py.tiers.push(PyramidTier { label: "Gold", value: 120u64, tone: ChartTone.Accent })
py.tiers.push(PyramidTier { label: "Silver", value: 340u64, tone: ChartTone.Info })
py.tiers.push(PyramidTier { label: "Bronze", value: 620u64, tone: ChartTone.Success })
py.tiers.push(PyramidTier { label: "Free", value: 1120u64, tone: ChartTone.Muted })
py
```

The bakery and its numbers are made up. Each block of code made the picture above it, with this site’s colours. Call `render_svg_html()`, `render_tui_ansi()` or `render_ir_json()` on the result.
