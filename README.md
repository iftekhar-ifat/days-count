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

### As a Chrome Extension

1. Build the project:

   ```bash
   npm run build
   ```

2. Open Chrome and navigate to `chrome://extensions/`

3. Enable **Developer mode** (toggle in the top right)

4. Click **Load unpacked** and select the `dist/` folder

5. Open a new tab to see your year progress!

### Development

```bash
npm install
npm run dev
```
