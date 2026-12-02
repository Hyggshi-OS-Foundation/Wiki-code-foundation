# UnsavedChangesGuard

Warns before you leave an edit page with unsaved changes.

**Current version:** v1.0.0

## Where it runs

Edit pages (`action=edit` and `action=submit`).

## Features

- Warns on reload and when closing the tab or window (the browser's own confirmation).
- Intercepts normal link clicks and shows a dialog with **Keep editing** (default) and **Leave page**.
- A floating badge shows **Unsaved changes** or **All changes saved**, and the tab title gets a ● marker while dirty.
- Compares against the text loaded with the page, so undoing your edits back to the original counts as saved again.
- Save, Show preview and Show changes never trigger the warning. The edit summary is watched too (can be turned off).
- Focus trap, Esc to keep editing, dark mode, mobile bottom sheet and reduced-motion support included.

## Files

| File | Wiki page |
|------|-----------|
| `HyggshiUnsavedChangesGuard.js` | `MediaWiki:HyggshiUnsavedChangesGuard.js` |
| `HyggshiUnsavedChangesGuard.css` | `MediaWiki:HyggshiUnsavedChangesGuard.css` |
| `Common.js` | Loader snippet: add its contents to `MediaWiki:Common.js` |
| `Full.js` | All-in-one build (CSS + JS in one file): paste into `MediaWiki:Common.js` instead of using separate pages |

## Installation

1. Create `MediaWiki:HyggshiUnsavedChangesGuard.css` and paste `HyggshiUnsavedChangesGuard.css`.
2. Create `MediaWiki:HyggshiUnsavedChangesGuard.js` and paste `HyggshiUnsavedChangesGuard.js`.
3. Load both from `MediaWiki:Common.js` (the same loader is in `Common.js` in this folder):

```js
importArticles(
    { type: "style", articles: ["MediaWiki:HyggshiUnsavedChangesGuard.css"] },
    { type: "script", articles: ["MediaWiki:HyggshiUnsavedChangesGuard.js"] }
);
```

Or use `Full.js` alone and skip steps 1 to 3. Use one method, not both. On Fandom, JS pages must be reviewed before they run for everyone; you see them yourself in test mode first.

## Configuration

Set `window.HyggshiUnsavedChangesGuardConfig` before the script loads:

```js
window.HyggshiUnsavedChangesGuardConfig = { watchSummary: true, showIndicator: true };
```

| Option | Default | Description |
|--------|---------|-------------|
| `watchSummary` | `true` | Count edit summary changes |
| `showIndicator` | `true` | Show the saved/unsaved badge |
| `interceptLinks` | `true` | Use our dialog for link clicks |
| `titleMarker` | `"● "` | Prefix on the tab title while dirty |
| `texts` | `English` | Dialog and badge strings |

## API

`window.HyggshiUnsavedChangesGuardAPI`: `isDirty()`, `markSaved()`, `check()`, `destroy()`, `version`, `config`.

## Notes

Browsers do not allow custom text in the reload/close-tab prompt, so that one is the standard browser message. Code editors that replace the textarea (Ace) are read on a best-effort basis.

## License

GNU General Public License v3.0, see [`../LICENSE`](../LICENSE).
