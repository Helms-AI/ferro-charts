# Charts of flow and place

Where things go, and where they are.

## Sankey

Show how an amount splits and joins on its way.

<div data-chart="sankey"></div>

```ferro
let base: ChartBase = ChartBase.new("sankey", "Where the flour goes")
    .with_subtitle("Kilograms a week")
    .with_dimensions(400u32, 220u32)
let sk: SankeyChart = SankeyChart.new(base, "kg")
sk.nodes.push(SankeyNode { id: "rye", label: "Rye", column: 0u32, tone: ChartTone.Info })
sk.nodes.push(SankeyNode { id: "wheat", label: "Wheat", column: 0u32, tone: ChartTone.Accent })
sk.nodes.push(SankeyNode { id: "bread", label: "Bread", column: 1u32, tone: ChartTone.Success })
sk.nodes.push(SankeyNode { id: "cake", label: "Cake", column: 1u32, tone: ChartTone.Warning })
sk.nodes.push(SankeyNode { id: "shop", label: "Shop", column: 2u32, tone: ChartTone.Success })
sk.nodes.push(SankeyNode { id: "cafe", label: "Cafés", column: 2u32, tone: ChartTone.Info })
sk.links.push(SankeyLink { source: "rye", target: "bread", value: 42u64, tone: ChartTone.Info })
sk.links.push(SankeyLink { source: "wheat", target: "bread", value: 28u64, tone: ChartTone.Accent })
sk.links.push(SankeyLink { source: "wheat", target: "cake", value: 18u64, tone: ChartTone.Warning })
sk.links.push(SankeyLink { source: "bread", target: "shop", value: 48u64, tone: ChartTone.Success })
sk.links.push(SankeyLink { source: "bread", target: "cafe", value: 22u64, tone: ChartTone.Info })
sk.links.push(SankeyLink { source: "cake", target: "shop", value: 18u64, tone: ChartTone.Warning })
sk
```

## Chord

Show the traffic between the members of one group.

<div data-chart="chord"></div>

```ferro
let base: ChartBase = ChartBase.new("chord", "Bread moved between shops")
    .with_subtitle("Boxes a week")
    .with_dimensions(420u32, 220u32)
let cd: ChordChart = ChordChart.new(base, "boxes")
cd.nodes.push(ChordNode { id: "north", label: "North", tone: ChartTone.Accent })
cd.nodes.push(ChordNode { id: "south", label: "South", tone: ChartTone.Info })
cd.nodes.push(ChordNode { id: "market", label: "Market", tone: ChartTone.Success })
cd.nodes.push(ChordNode { id: "harbour", label: "Harbour", tone: ChartTone.Warning })
cd.nodes.push(ChordNode { id: "station", label: "Station", tone: ChartTone.Muted })
cd.flows.push(ChordFlow { source: "north", target: "market", value: 84u64, tone: ChartTone.Accent })
cd.flows.push(ChordFlow { source: "south", target: "north", value: 62u64, tone: ChartTone.Info })
cd.flows.push(ChordFlow { source: "market", target: "harbour", value: 48u64, tone: ChartTone.Success })
cd.flows.push(ChordFlow { source: "harbour", target: "station", value: 36u64, tone: ChartTone.Warning })
cd.flows.push(ChordFlow { source: "north", target: "station", value: 70u64, tone: ChartTone.Accent })
cd
```

## Map

Show places on a simple world map.

<div data-chart="geomap"></div>

```ferro
let base: ChartBase = ChartBase.new("geomap", "Where our readers bake")
    .with_subtitle("Readers of the recipe letter")
    .with_dimensions(400u32, 220u32)
let gm: GeoMapSvg = GeoMapSvg.new(base)
gm.pins.push(GeoPin { id: "us-w", label: "Oregon", x_pct: 17u32, y_pct: 38u32, metric: "410", tone: ChartTone.Success })
gm.pins.push(GeoPin { id: "us-e", label: "New York", x_pct: 27u32, y_pct: 39u32, metric: "620", tone: ChartTone.Info })
gm.pins.push(GeoPin { id: "eu-c", label: "Munich", x_pct: 52u32, y_pct: 31u32, metric: "980", tone: ChartTone.Accent })
gm.pins.push(GeoPin { id: "ap-t", label: "Tokyo", x_pct: 83u32, y_pct: 40u32, metric: "230", tone: ChartTone.Warning })
gm
```

The bakery and its numbers are made up. Each block of code made the picture above it, with this site’s colours. Call `render_svg_html()`, `render_tui_ansi()` or `render_ir_json()` on the result.
