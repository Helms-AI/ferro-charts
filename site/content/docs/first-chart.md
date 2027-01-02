# Make your first chart

Write a line chart to a file, then open it in a browser.

## 1. Write the program

Replace `src/main.ferro` in a project that [has Ferro Charts](install):

```ferro
namespace coffee.main;

fn main() {
    let base: ChartBase = ChartBase.new("coffee", "Cups of coffee")
    let chart: LineChart = LineChart.new(base, "cups")

    let week: ChartSeries = ChartSeries.new("This week", ChartTone.Accent, true)
    week.values.push(12i64)
    week.values.push(18i64)
    week.values.push(34i64)
    chart.series.push(week)

    chart.x_labels.push("Mon")
    chart.x_labels.push("Tue")
    chart.x_labels.push("Wed")

    std.sys.Fs.write_str("coffee.html", render_charts_fragment_wrap(chart.render_svg_html()))
    std.sys.Stdio.write_out(chart.render_tui_ansi())
}
```

## 2. Run it

```sh
ferro run .
```

The terminal shows the small version:

```text
Cups of coffee
  This week  ▁▂█  [min=12, max=34, last=34 cups]
```

## 3. Open the page

```sh
open coffee.html
```

On Linux, use `xdg-open coffee.html`.

## What each part does

| Part | Job |
| --- | --- |
| `ChartBase` | The name, title, size and theme. Every chart has one |
| `"coffee"` | The `id` in the page. Give each chart on a page its own |
| `ChartSeries` | One line: its name, its [tone](colour) and its values |
| `true` | Fill the area under the line |
| `"cups"` | The unit, shown in the terminal and in the data |

Values are whole numbers. To show 1.5 seconds, use 1500 and the unit `ms`.

## Next

- [Three ways to write a chart](outputs)
- [Charts that compare](charts-compare)
