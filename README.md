# Days Count

A Chrome extension that replaces your new tab page with the current year, drawn as a grid of days. Red squares are days already gone, green is today, and grey is what's left.

![Days Count new tab page](./example.png)

## Features

- **The whole year at a glance**: one square per day, laid out week by week with month labels
- **Days left**, in big numbers, plus **weekends left** and the current week
- **Year progress bar** showing how much of the year is done
- **Hover any day** to see its date and how long ago it was, or how far away it is
- **Live clock** and today's date
- **Quick links** to Gmail and your Google Account
- **Light and dark mode**, following your system setting
- **Local week start**: weeks start on Sunday or Monday depending on your language settings, and "weekends left" uses your local weekend

### Privacy

Days Count asks for no permissions, collects no data, and loads nothing from the internet. Everything, including the font, ships inside the extension, so it works offline.

## Install

### From a release

1. Download the latest `days-count-<version>.zip` from the [Releases page](https://github.com/iftekhar-ifat/days-count/releases)
2. Unzip it into a folder
3. Open `chrome://extensions` in Chrome
4. Turn on **Developer mode** (top right)
5. Click **Load unpacked** and select the unzipped folder
6. Open a new tab. If Chrome asks "Change back to Google?", click **Keep it**
7. If Chrome shows a footer at the bottom of the page with "Days Count" in it, click **Customize** in the bottom-right corner and turn off **Footer**

### From source

You need [Node.js](https://nodejs.org) and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm approve-builds   # first time only: allow esbuild's build script
pnpm build
```

Then load the `days-count/` folder with **Load unpacked**, as above.

## Development

```bash
pnpm dev      # start the dev server with live reload
pnpm lint     # run ESLint
pnpm build    # type-check and build into days-count/
```

The dev server runs the page in a normal browser tab, so you can work on it without reloading the extension. After `pnpm build`, click the reload button on the extension in `chrome://extensions` to see your changes in a new tab.

### Project layout

| Path | What it is |
| --- | --- |
| `src/lib/year.ts` | Date maths: day of year, week layout, weekends left, midnight timing |
| `src/components/year-grid.tsx` | The week × weekday grid with month and weekday labels |
| `src/components/day-marker.tsx` | One day square and its tooltip |
| `src/components/stats.tsx` | Days left, weekends left and week number |
| `src/components/progress.tsx` | Year progress bar |
| `src/components/date-time.tsx` | Clock and date |
| `src/components/top-bar.tsx` | Gmail and Google Account links |
| `public/manifest.json` | Chrome extension manifest |
| `store/` | Chrome Web Store listing text, screenshots and promo images |

Built with React, TypeScript, Vite and Tailwind CSS.

## Publishing

See [`store/LISTING.md`](./store/LISTING.md) for the Chrome Web Store listing text, the privacy form answers, and the steps to package and submit a new version.

## License

[MIT](./LICENSE)
