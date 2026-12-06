# Chrome Web Store submission: Days Count 1.0.0

Everything you need to submit is in this folder. Copy each text block into the
matching field in the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole).

| File | Where it goes |
| --- | --- |
| `days-count-1.0.0.zip` | **Package** → Upload new package |
| `store-icon-128.png` | **Store listing** → Store icon |
| `screenshot-1-dark.png`, `screenshot-2-light.png` | **Store listing** → Screenshots (1280×800) |
| `promo-small-440x280.png` | **Store listing** → Small promo tile |

---

## Store listing

**Name** (comes from the manifest)

```
Days Count
```

**Summary** (comes from the manifest, 132 characters max)

```
See your year as a grid of days: how many are gone and how many are left, every time you open a new tab.
```

**Description**

```
Every new tab shows your year as a grid of days, one square for each.

Red squares are days already gone. Green is today. Grey is what's left. Open a new tab and you see exactly how much of the year you've used, and how little remains.

WHAT YOU SEE
• The whole year at a glance, laid out week by week with month labels
• Days left, in big numbers
• Weekends left this year
• The current week, and a year progress bar
• Hover any day to see its date and how long ago it was, or how far away it is
• A live clock and today's date
• A quick link to Gmail and your Google Account

BUILT TO STAY OUT OF YOUR WAY
• Works offline. Nothing is loaded from the internet
• No account, no sign-in, no tracking
• Asks for no permissions
• Follows your system's light or dark mode
• Starts the week on the day your language settings use

Make them count.
```

**Category**: Productivity (pick the closest Productivity subcategory the form offers)

**Language**: English

**Homepage URL**

```
https://github.com/iftekhar-ifat/days-count
```

**Support URL**

```
https://github.com/iftekhar-ifat/days-count/issues
```

**Mature content**: No

**Global promo video, marquee promo tile, official URL**: optional, leave empty.

---

## Privacy practices tab

**Single purpose**

```
Days Count replaces the new tab page with a view of the current year as a grid of days, showing how many days have passed and how many remain.
```

**Permission justification**: the extension requests no permissions, so there is nothing to justify.

**Remote code**: choose **"No, I am not using remote code."** All JavaScript, CSS and fonts are bundled in the package.

**Data usage**: tick **none** of the data types. The extension collects and sends no user data.
Then tick all three certifications (no selling data, no unrelated use, no creditworthiness use).

**Privacy policy URL**: not required, because no user data is collected. Leave it blank unless the form insists, in which case link to the GitHub README.

---

## Distribution tab

- **Payments**: Free
- **Visibility**: Public (or Unlisted to test with a link first)
- **Regions**: All regions

## Account tab (first time only)

- **Publisher name**: the name shown as the developer on the store page
- **Contact email**: must be verified before you can publish
- **Trader / non-trader**: choose **non-trader** if this is a free personal project you don't earn from. Choose trader if you publish it as a business or make money from it; traders must show an address and phone number publicly.

---

## Steps to submit

1. Register as a developer at https://chrome.google.com/webstore/devconsole. There's a one-time US$5 registration fee, and your Google account needs 2-Step Verification turned on.
2. Click **New item** and upload `days-count-1.0.0.zip`.
3. Fill in **Store listing** with the text and images above.
4. Fill in **Privacy practices** as above.
5. Under **Distribution**, choose Public (or Unlisted to share by link first), and the regions.
6. Click **Submit for review**. Review usually takes from a few days to a couple of weeks. You'll get an email.

After installing, Chrome shows a "Change back to Google?" notice the first time the new tab opens. That's normal for every new tab extension; users click **Keep it**.

---

## Releasing an update later

1. Bump `version` in `public/manifest.json` and `package.json` (e.g. `1.0.1`). The store rejects a package whose version isn't higher than the last one.
2. Build and zip, with `manifest.json` at the top of the zip:

   ```bash
   pnpm build
   cd days-count && zip -qrX ../store/days-count-$(node -p "require('../package.json').version").zip . -x '.*'
   ```

3. In the dashboard, open the item → **Package** → **Upload new package**, then **Submit for review**.
