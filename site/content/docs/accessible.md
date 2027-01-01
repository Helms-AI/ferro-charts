# Accessible charts

What the library does for you, and the two things you must add.

## What the library does

- Each picture has the role `img` and a name for screen readers. The name is the title, or the text you give to `with_aria_label`.
- Most marks have a `title` that shows their value under the pointer.
- The output has no animation and no script.

## Add a table

A screen reader says the title of a chart, but not its values. Put the same numbers in a table near the chart, as the front page does. Or link to a [CSV file](files).

```html
<table>
  <caption>Cups of coffee</caption>
  <tr><th scope="col">Day</th><th scope="col">Cups</th></tr>
  <tr><th scope="row">Mon</th><td>12</td></tr>
</table>
```

## Write a useful name

Say what the chart shows, not what it is:

```ferro
let base: ChartBase = ChartBase.new("coffee", "Cups of coffee")
    .with_aria_label("Cups of coffee rose from 12 on Monday to 34 on Wednesday")
```

## Check your colours

[WCAG 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast) asks for a contrast of 3 to 1 between a mark and what it touches. Small text needs 4.5 to 1 for level AA and 7 to 1 for AAA. The axis labels are small, so test `--ui-chart-tick` first. This site makes them darker than the library does.
