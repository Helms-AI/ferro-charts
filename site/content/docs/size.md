# Set the size and the parts

`ChartBase` holds what every chart shares.

## Methods

Each method gives back a changed copy, so you can write them in a row.

| Method | What it sets | Default |
| --- | --- | --- |
| `with_subtitle(text)` | The line under the title | none |
| `with_aria_label(text)` | What a screen reader says | the title |
| `with_size(size)` | `Sm`, `Md` or `Lg` | `Md` |
| `with_dimensions(width, height)` | The exact size | 520 by 220 |
| `with_legend(on)` | The legend | on |
| `with_grid(on)` | The lines behind the chart | on |
| `with_compact(on)` | Less space around the chart | off |
| `with_theme_id(name)` | The [theme](themes) | `ferro` |

```ferro
let base: ChartBase = ChartBase.new("disk", "Disk used")
    .with_subtitle("All drives")
    .with_size(ChartSize.Lg)
    .with_grid(false)
```

## Sizes

| Size | Width | Height |
| --- | --- | --- |
| `Sm` | 320 | 160 |
| `Md` | 520 | 220 |
| `Lg` | 760 | 300 |

The size sets the shape and how large the text is next to the marks. On a page, the picture grows and shrinks with its container.
