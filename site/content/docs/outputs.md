# Three ways to write a chart

Every chart can become a picture, terminal text or data. The numbers stay the same.

## A picture for a web page

```ferro
let html: str = chart.render_svg_html()
```

This gives a `<figure>` with the title and an `<svg>` inside. It holds no script.

The figure needs the shared styles once on each page:

```ferro
let styles: str = emit_charts_css()
```

For a page with a few charts, let the library add the styles for you:

```ferro
let part: str = render_charts_fragment_wrap(html)
```

## Text for a terminal

```ferro
std.sys.Stdio.write_out(chart.render_tui_ansi())
```

The text uses block characters and 24-bit colour. A bar chart looks like this:

```text
Loaves baked in a day · A weekday and a Saturday
  Sourdough
    ██████ 120 loaves (Weekday)
    █████████████████ 320 loaves (Saturday)
  Rye
    ████████ 148 loaves (Weekday)
    ███████████████████ 355 loaves (Saturday)
  Baguette
    █████ 102 loaves (Weekday)
    ███████████████ 275 loaves (Saturday)
  Rolls
    ██████████ 190 loaves (Weekday)
    ████████████████████████ 430 loaves (Saturday)
```

## Data for another program

```ferro
let json: str = chart.render_ir_json()
```

```json
{"schema_version":1,"kind":"line_chart","id":"coffee","theme":"ferro","title":"Cups of coffee","subtitle":"","width":520,"height":220,"unit":"cups","x_labels":["Mon","Tue","Wed"],"series":[{"name":"This week","tone":"accent","filled_area":true,"values":[12,18,34]}],"y_min":12,"y_max":34}
```

An agent or a script can read the values from this instead of from a picture.

## One function for any chart

Every chart has the same three methods, from the trait `ChartRenderer`. So one function can take them all:

```ferro
fn save<T: ChartRenderer>(chart: T, path: str) {
    std.sys.Fs.write_str(path, render_charts_fragment_wrap(chart.render_svg_html()))
}
```
