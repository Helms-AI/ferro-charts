# Limits of version 0.5.1

What Ferro Charts can’t do yet, and what to do instead.

| Limit | What to do |
| --- | --- |
| Values are whole numbers | Use a smaller unit: 1500 `ms` for 1.5 seconds |
| Screen readers get the title, not the values | [Add a table](accessible#add-a-table) |
| QR codes and barcodes (`QrCodeSvg`, `BarcodeSvg`) can’t be scanned. They only look like codes | Use another library for codes |
| Charts don’t move, zoom or update by themselves | Draw the chart again with the new numbers |
| `TelemetryOverviewPage` shows fixed sample numbers | Build your own page with the [layouts](layouts) |
| Ferro 0.5.2 can’t compile the library to `wasm32` directly | Follow [the three steps](browser) |
| `ferro run` on the gallery example fails inside the library’s own folder | Copy the example into [a project that has the library](install) |

We tested version 0.5.1 with Ferro 0.5.2 on a Mac with Apple silicon.
