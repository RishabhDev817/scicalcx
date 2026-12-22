# SciCalcX Quick Calc — Browser Extension

Offline-first math, unit, and currency calculator for **Microsoft Edge**, **Mozilla Firefox**, and **Google Chrome**.

- **Name**: SciCalcX Quick Calc
- **Version**: 1.0.0
- **Permissions**: `contextMenus`, `activeTab`, `scripting`, `storage` (no `host_permissions`, no `<all_urls>`, no user tracking)

---

## Build & Package

```bash
npm run ext:build          # Builds extension/dist-chrome/ (Edge & Chrome)
npm run ext:build:firefox  # Builds extension/dist-firefox/ (Firefox MV3 event page)
npm run ext:zip            # Builds both and creates extension/quickcalc-edge-chrome.zip & extension/quickcalc-firefox.zip
npm run test:ext           # Runs unit tests for extension/src/parse.ts
```

---

## Load Unpacked for Testing

### Microsoft Edge
1. Open `edge://extensions`
2. Enable **Developer mode** (left sidebar toggle)
3. Click **Load unpacked** and select `extension/dist-chrome/`

### Mozilla Firefox
1. Open `about:debugging#/runtime/this-firefox`
2. Click **Load Temporary Add-on…**
3. Select `extension/dist-firefox/manifest.json`

### Google Chrome
1. Open `chrome://extensions`
2. Enable **Developer mode** (top-right toggle)
3. Click **Load unpacked** and select `extension/dist-chrome/`

---

## Store Submission Guide

### Microsoft Edge Add-ons (Free — Partner Center)
1. Sign in to **Microsoft Partner Center** → Edge Add-ons.
2. Upload `extension/quickcalc-edge-chrome.zip`.
3. Fill in the store listing details below.

### Mozilla Firefox Add-ons (Free — addons.mozilla.org)
1. Sign in to **addons.mozilla.org (AMO) Developer Hub**.
2. Upload `extension/quickcalc-firefox.zip`.
3. When asked if source code is needed for minified/bundled JS, upload a zip of the repository (`extension/` + `src/lib/` + `scripts/build-extension.mjs`) with build step `npm run ext:build:firefox`.

### Google Chrome Web Store (Optional)
- Note: The Chrome Web Store requires a one-time **$5 USD** developer registration fee, so publishing there is optional.

---

## Store Listing Copy

- **Name**: SciCalcX Quick Calc
- **Short Summary (113 / 132 chars)**:
  `Instant math, unit, and currency calculator in your toolbar or right-click menu. Works offline with zero tracking.`
- **Category**: Productivity
- **Privacy Policy URL**: `https://scicalcx.com/privacy/`
- **Single-Purpose Statement**:
  SciCalcX Quick Calc provides a single purpose: instant mathematical evaluation, unit conversion, and currency conversion from the browser toolbar popup or right-click text selection.
- **Permission Justifications**:
  - `contextMenus`: Adds the "Calculate with SciCalcX" item when text is selected on a page.
  - `activeTab`: Reads the current selection when the user clicks the context menu or presses `Alt+S`, and injects the result bubble into the active tab only on user action.
  - `scripting`: Runs the isolated Shadow DOM bubble renderer in the active tab after a user-triggered right-click calculation.
  - `storage`: Saves the user's last 5 calculations and cached exchange rates locally in the browser (`chrome.storage.local`).
- **Long Description**:
  SciCalcX Quick Calc brings SciCalcX's fast, private math and conversion tools directly to your browser toolbar and right-click menu.
  - **Toolbar Popup**: Calculate math expressions (with DEG/RAD toggle and local history), convert length, mass, temperature, speed, area, volume, time, and data units, or convert currencies.
  - **Right-Click Calculation**: Highlight any expression (`12*(3+4)`), unit (`5 miles in km`), or currency (`$50`) on a webpage, right-click, and choose **Calculate with SciCalcX** to see an instant answer bubble.
  - **Keyboard Shortcut**: Press `Alt+S` to open Quick Calc with your current selection pre-filled.
  - **Private by Design**: No accounts, no analytics, and no tracking. Math and unit conversions run 100% offline. Currency conversion optionally fetches public exchange rates when you open the Currency tab.

---

## Screenshots Checklist (1280×800)
1. **Popup Calculate Tab** — showing an expression (`12*(3+4)`), result (`84`), DEG/RAD toggle, and recent history.
2. **Popup Convert Tab** — showing a unit conversion (`5 mi → 8.04672 km`).
3. **Popup Currency Tab** — showing live/cached currency conversion and rate timestamp.
4. **Right-Click Answer Bubble** — showing selected text on a webpage with the Shadow DOM answer bubble next to it.
5. **Dark & Light Theme Comparison** — showing the extension adapting automatically to the browser/OS color scheme.
