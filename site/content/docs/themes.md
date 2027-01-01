# Change the theme

One call gives a chart another set of colours.

## Pick a theme

```ferro
let base: ChartBase = ChartBase.new("disk", "Disk used").with_theme_id("paper")
```

| Name | Ground |
| --- | --- |
| `ferro` | Dark. The default |
| `ferro-light` | Light |
| `obsidian` | Dark, with blue |
| `paper` | Light, with blue |
| `cobalt` | Dark blue |
| `high-contrast` | Black, with yellow |

Try them on the front page, under “One word changes every chart”.

## How a theme reaches the page

A chart in the default theme, `ferro`, reads its colours from the page and falls back to its own. A chart in any other theme carries its colours in its `style` attribute, so it looks the same everywhere.

If you want your page to control the colours, keep the default theme and [set the variables](colour).

## Change one chart

`with_override` changes the ground, text, border or accent of a single chart:

```ferro
let calm: AtomThemeOverride = AtomThemeOverride.none()
let base: ChartBase = ChartBase.new("disk", "Disk used").with_override(calm)
```
