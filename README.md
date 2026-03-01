# Days Count

A Chrome new tab extension that visualizes the progress of the current year as a grid of days.

![Days Count](/example.png)

## Features

- Visual grid showing all days of the year
- **Red-colored dots** - days that have passed
- **Pulsing green dot** - today
- **Gray dots** - future days remaining
- Progress bar showing percentage complete
- Live clock display

## Installation

### Quick Install

1. Download the `days-count.zip` file from the latest release
2. Extract the zip file
3. Open Chrome and navigate to `chrome://extensions/`
4. Enable **Developer mode** (toggle in the top right)
5. Click **Load unpacked** and select the extracted `days-count` folder
6. Open a new tab to see your year progress!
7. Remove Chrome Footer (If Visible)  
   If you see a footer at the bottom of the new tab page where “days count” is written, follow these steps:
   - Click **Customize** in the bottom-right corner
   - Turn off the **Footer** option

### Build from Source

```bash
pnpm install
pnpm run build
```

Then load the `days-count/` folder as an unpacked extension.
