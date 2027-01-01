# Say what a value means, not its colour

Give each value a tone. The theme decides the colour.

## The six tones

| Tone | Use it for | Colour variable |
| --- | --- | --- |
| `Accent` | The value that matters most | `--ui-chart-s1` |
| `Info` | A plain second value | `--ui-chart-s2` |
| `Success` | Good, done, under the limit | `--ui-chart-s3` |
| `Warning` | Close to a limit | `--ui-chart-s4` |
| `Danger` | Over a limit, failed | `--ui-chart-s6` |
| `Muted` | Everything else | `--ui-chart-tick` |

```ferro
let now: ChartSeries = ChartSeries.new("This week", ChartTone.Accent, true)
let before: ChartSeries = ChartSeries.new("Last week", ChartTone.Muted, false)
```

## Use your own colours on a web page

Charts in the default theme read each colour from a CSS variable. Set the variables, and every chart on the page follows. This site does that:

```css
:root {
  --ui-chart-s1: #a61919;
  --ui-chart-s2: #0f172a;
  --ui-chart-s3: #475569;
  --ui-text-primary: #0f172a;
  --ui-chart-tick: #3d4a5e;
}
```

Charts with [another theme](themes) carry their own values, so the page can’t change those.

## Make one value stand out

Give one value `Accent` and the rest `Muted` or `Info`. A reader finds the one that differs at once.

<div data-chart="lollipop"></div>

Colour must not be the only sign. Keep the labels on, and read [Accessible charts](accessible).
