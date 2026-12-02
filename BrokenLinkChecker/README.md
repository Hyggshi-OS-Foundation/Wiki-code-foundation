# BrokenLinkChecker

Finds internal links that point to pages that do not exist, shows where they appear and links to the fix.

**Current version:** v1.0.0

## Where it runs

Normal page views (not edit pages and not special pages). A **Links** button with a red count appears at the bottom right.

## Features

- Counts red links on page load (no API calls) and shows the number on the button.
- Opening the panel double-checks every linked title with the API, so it also catches links that look blue but point to a deleted page, and red links to pages created since the page was cached.
- Each entry shows the target title, the link text and the **section** where it appears (or Introduction).
- **Show** scrolls to the link and highlights it. **Create page** opens the editor for the missing page. **Edit section** opens the current page at that section.
- Links inside the table of contents, edit links and category list are ignored. External links are never checked.
- If the API is unreachable it falls back to red links only and says so.
- Dark mode, keyboard (Esc closes), mobile full-width panel and reduced-motion support included.

## Files

| File | Wiki page |
|------|-----------|
| `HyggshiBrokenLinkChecker.js` | `MediaWiki:HyggshiBrokenLinkChecker.js` |
| `HyggshiBrokenLinkChecker.css` | `MediaWiki:HyggshiBrokenLinkChecker.css` |
| `Common.js` | Loader snippet: add its contents to `MediaWiki:Common.js` |
| `Full.js` | All-in-one build (CSS + JS in one file): paste into `MediaWiki:Common.js` instead of using separate pages |

## Installation

1. Create `MediaWiki:HyggshiBrokenLinkChecker.css` and paste `HyggshiBrokenLinkChecker.css`.
2. Create `MediaWiki:HyggshiBrokenLinkChecker.js` and paste `HyggshiBrokenLinkChecker.js`.
3. Load both from `MediaWiki:Common.js` (the same loader is in `Common.js` in this folder):

```js
importArticles(
    { type: "style", articles: ["MediaWiki:HyggshiBrokenLinkChecker.css"] },
    { type: "script", articles: ["MediaWiki:HyggshiBrokenLinkChecker.js"] }
);
```

Or use `Full.js` alone and skip steps 1 to 3. Use one method, not both. On Fandom, JS pages must be reviewed before they run for everyone; you see them yourself in test mode first.

## Configuration

Set `window.HyggshiBrokenLinkCheckerConfig` before the script loads:

```js
window.HyggshiBrokenLinkCheckerConfig = { verifyWithApi: true, autoScan: true };
```

| Option | Default | Description |
|--------|---------|-------------|
| `verifyWithApi` | `true` | Verify titles with the API when the panel opens |
| `autoScan` | `true` | Count red links on load |
| `batchSize` | `50` | Titles per API request |
| `namespaces` | `null` | Limit to these namespace numbers |
| `contentSelector` | `content selectors` | Where to look for links |
| `ignoreSelector` | `TOC, edit links...` | Links inside these are skipped |

## API

`window.HyggshiBrokenLinkCheckerAPI`: `scan(withApi)`, `collect(root)`, `open()`, `destroy()`, `version`, `config`.

## Notes

Only internal links are checked. It does not look at links inside templates that are not rendered on the page.

## License

GNU General Public License v3.0, see [`../LICENSE`](../LICENSE).
