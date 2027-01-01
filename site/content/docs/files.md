# Save a chart to a file

Write an SVG picture, a web page or a CSV table.

## An SVG picture

```ferro
std.sys.Fs.write_str("coffee.svg", export_standalone_svg(chart.render_svg_html()))
```

The file holds its own styles, so it opens in a browser without the page around it. The title is not part of the picture. Put it in the text beside it.

## A CSV table

```ferro
let heads: Vec<str> = ["Day", "Cups"]
let cells: Vec<str> = ["Mon", "12", "Tue, late", "18"]
std.sys.Fs.write_str("coffee.csv", export_chart_csv(heads, cells))
```

Give the cells in one list, row after row. Cells with a comma get quotes:

```text
Day,Cups
Mon,12
"Tue, late",18
```

Offer this file next to the chart. It is the quickest way to give readers the exact numbers.
