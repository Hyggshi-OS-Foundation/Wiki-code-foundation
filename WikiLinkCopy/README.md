# WikiLinkCopy

Copy the page link and wiki syntax with one click.

**Current version:** v1.0.0

## Where it runs

Every page that has a title heading. A **Copy link** button appears next to the page title.

## Features

- Canonical URL (uses the page's `<link rel="canonical">`).
- `[[Page]]`.
- `[[Page|Display text]]`: uses the text you selected on the page, otherwise a placeholder.
- Markdown link: `[Title](url)`, with brackets and parentheses escaped.
- Alt+click any internal link in the content to copy its `[[wikitext]]` (turn off with `altClick: false`).
- Uses the Clipboard API with an automatic fallback for older browsers, shows a small confirmation toast, and works with the keyboard (arrow keys, Esc).
- Dark mode and reduced-motion support included.

## Files

| File | Wiki page |
|------|-----------|
| `HyggshiWikiLinkCopy.js` | `MediaWiki:HyggshiWikiLinkCopy.js` |
| `HyggshiWikiLinkCopy.css` | `MediaWiki:HyggshiWikiLinkCopy.css` |
| `Common.js` | Loader snippet: add its contents to `MediaWiki:Common.js` |
| `Full.js` | All-in-one build (CSS + JS in one file): paste into `MediaWiki:Common.js` instead of using separate pages |

## Installation

1. Create `MediaWiki:HyggshiWikiLinkCopy.css` and paste `HyggshiWikiLinkCopy.css`.
2. Create `MediaWiki:HyggshiWikiLinkCopy.js` and paste `HyggshiWikiLinkCopy.js`.
3. Load both from `MediaWiki:Common.js` (the same loader is in `Common.js` in this folder):

```js
importArticles(
    { type: "style", articles: ["MediaWiki:HyggshiWikiLinkCopy.css"] },
    { type: "script", articles: ["MediaWiki:HyggshiWikiLinkCopy.js"] }
);
```

Or use `Full.js` alone and skip steps 1 to 3. Use one method, not both. On Fandom, JS pages must be reviewed before they run for everyone; you see them yourself in test mode first.

## Configuration

Set `window.HyggshiWikiLinkCopyConfig` before the script loads:

```js
window.HyggshiWikiLinkCopyConfig = { altClick: true };
```

| Option | Default | Description |
|--------|---------|-------------|
| `altClick` | `true` | Alt+click a link to copy [[wikitext]] |
| `anchorSelector` | `title selectors` | Where the button is placed |
| `contentSelector` | `content selectors` | Where Alt+click works |
| `toastMs` | `1800` | How long the toast stays |
| `texts` | `English` | Button and menu strings |

## API

`window.HyggshiWikiLinkCopyAPI`: `canonicalUrl(title)`, `wikiLink(title)`, `pipedLink(title, display)`, `markdownLink(title, url)`, `copy(text, label)`, `destroy()`, `version`, `config`.

## Notes

Copying requires a secure page (HTTPS), which Fandom uses.

## License

GNU General Public License v3.0, see [`../LICENSE`](../LICENSE).
