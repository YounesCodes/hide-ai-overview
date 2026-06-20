# Hide AI Overview

A browser extension that removes Google's AI Overview box from search results.

No settings, no analytics, no network requests. It just watches the page and removes the AI Overview element when it appears.

Also hides the "AI Mode" button from the search filters.

## How to use

1. Clone this repo
2. `npm install`
3. `npx wxt build`
4. Load `.output/chrome-mv3/` into Chrome via `chrome://extensions/` (Developer mode → Load unpacked)

For Firefox: `npx wxt build -b firefox` → load `.output/firefox-mv2/`

Toggle the extension on/off by clicking the icon in your toolbar.

## Build outputs

| Browser | Command | Output |
|---------|---------|--------|
| Chrome | `npx wxt build` | `.output/chrome-mv3/` |
| Firefox | `npx wxt build -b firefox` | `.output/firefox-mv2/` |
| Chrome zip | `npx wxt zip` | `.output/*-chrome.zip` |
| Firefox zip | `npx wxt zip -b firefox` | `.output/*-firefox.zip` |

## How it works

The content script runs at `document_start` on Google search pages and sets up a MutationObserver. When the AI Overview element appears in the DOM, it's immediately removed (display:none with all the trimmings). The toggle saves its state to `chrome.storage.local`.