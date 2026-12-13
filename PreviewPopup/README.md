# HyggshiPreviewPopup

A lightweight hover-preview tool for MediaWiki and Fandom wikis, built for the [Hyggshi OS Wiki](https://hyggshi-os.fandom.com). Hover over an internal link to see a small popup with the page's thumbnail and a short description, without leaving the current page.

**Current version:** v1.0.3 (Stable)

## Features

- Hover preview for internal wiki links
- Thumbnail and short description, with a first-paragraph fallback when a page has no extract
- Cache and API optimization (in-memory and `sessionStorage` cache, duplicate requests merged)
- Dark mode
- Configurable hover timing and popup width
- Mobile support: long-press a link to preview it
- Keyboard support: focus a link with Tab, press Esc to close
- Smooth animations, disabled automatically for users who prefer reduced motion
- Clean shutdown with `destroy()`

## Files

| File | Wiki page | Purpose |
|------|-----------|---------|
| `HyggshiPreviewPopup.js` | `MediaWiki:HyggshiPreviewPopup.js` | Script logic |
| `HyggshiPreviewPopup.css` | `MediaWiki:HyggshiPreviewPopup.css` | Styles |
| `Common.js` | `MediaWiki:Common.js` | Loader that imports the two files above |
| `Full.js` | `MediaWiki:Common.js` | All-in-one build (CSS + JS in one file) |

## Installation

1. Create `MediaWiki:HyggshiPreviewPopup.css` and paste the contents of `HyggshiPreviewPopup.css`.
2. Create `MediaWiki:HyggshiPreviewPopup.js` and paste the contents of `HyggshiPreviewPopup.js`.
3. Add the contents of `Common.js` to `MediaWiki:Common.js`.
4. Hard-reload the wiki (Ctrl+Shift+R). The browser console should show:
   `[Hyggshi PreviewPopup] Initialized successfully (v1.0.3)`

> On Fandom, custom JavaScript must be approved by Fandom's review team before it is visible to all readers. Until then it only runs for you in test mode.

## Usage

- **Desktop:** hover over an internal link.
- **Mobile:** press and hold an internal link. A card appears at the bottom with an "Open page" button. Tap outside to close it.
- **Keyboard:** Tab to a link to open the preview, Esc to close it.

Links to `Special:`, `File:`, `Image:` and `Media:` pages, edit or history links, and external links do not show a preview.

## Configuration

Set options before the loader in `MediaWiki:Common.js`:

```js
window.HyggshiPreviewPopupConfig = {
    hoverDelay: 250,
    hideDelay: 150,
    width: 380
};
```

| Option | Default | Description |
|--------|---------|-------------|
| `hoverDelay` | `350` | Milliseconds before the popup appears |
| `hideDelay` | `180` | Milliseconds before the popup hides |
| `longPressDelay` | `500` | Long-press time on touch devices (ms) |
| `width` | `340` | Popup width in pixels |
| `thumbnailWidth` | `320` | Requested thumbnail width |
| `maxExtractSentences` | `3` | Sentences in the description |
| `fallbackMaxChars` | `280` | Maximum length of the fallback description |
| `cacheTtlMs` | `600000` | Cache lifetime (10 minutes) |
| `useSessionCache` | `true` | Also cache in `sessionStorage` |
| `enableMobile` | `true` | Enable long-press preview on touch devices |

## Developer tools

Run these in the browser console:

```js
HyggshiPreviewPopupVersion          // installed version
HyggshiPreviewPopupAPI.clearCache() // clear cached previews
HyggshiPreviewPopupAPI.destroy()    // remove the popup and all listeners
```

## How it works

The script calls the MediaWiki API (`action=query` with `extracts` and `pageimages`) to get a page's introduction and thumbnail. If the page has no text extract, it uses `action=parse` on the introduction section and takes the first real paragraph. Results are cached to keep API usage low.

## Compatibility

- Uses ES5 syntax only, as required by Fandom's JavaScript parser (no `async`/`await`, `let`, `const`, arrow functions or template literals).
- Requires `fetch`, `Promise`, `URL`, `URLSearchParams`, `DOMParser` and `Element.closest`. On browsers without them, the script exits quietly.

## Version history

| Version | Feature |
|---------|---------|
| v0.1.0 | Basic hover preview |
| v0.2.0 | Thumbnail and description |
| v0.3.0 | Cache and API optimization |
| v0.4.0 | Dark mode |
| v0.5.0 | Configurable hover timing |
| v0.6.0 | Mobile support |
| v1.0.0 | Stable release |
| v1.0.1 | Width config, touch handling, API errors, `destroy()`, keyboard and ARIA support |
| v1.0.2 | JS and CSS split into separate files |
| v1.0.3 | Fix: no popup on the wiki logo, navigation, table of contents ("Contents") or edit links; "[edit]" and "Contents" removed from previews. New config: `contentSelector`, `ignoreSelector` |

## License

This project is licensed under the [GNU General Public License v3.0](LICENSE).

You are free to use, modify and redistribute this software under the terms of the GPL-3.0. Any distributed derivative work must also be released under GPL-3.0 with its source code available.

## Author

Created by Hyggshi for the Hyggshi OS Wiki, part of the Hyggshi OS Foundation.
