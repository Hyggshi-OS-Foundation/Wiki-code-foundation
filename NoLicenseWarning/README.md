# NoLicenseWarning

Warns people when they try to upload a file on `Special:Upload` without choosing a license.

**Current version:** v1.0.0

## Features

- A warning dialog appears when the license selector is empty, with **Choose a license** (default) and **Upload anyway**.
- **Choose a license** closes the dialog, scrolls to the selector, focuses it and highlights it.
- An inline hint next to the selector shows "No license selected." until a license is picked.
- Optional help link to your licensing policy page.
- Optional strict mode that removes **Upload anyway**.
- Re-uploads (new versions of an existing file) are never warned.
- If the wiki has no license selector, it falls back to checking the upload description for a template or the word "license".
- Focus is trapped inside the dialog, Esc closes it, and focus is restored. Dark mode, mobile bottom sheet and reduced-motion support included.

## Files

| File | Wiki page |
|------|-----------|
| `HyggshiNoLicenseWarning.js` | `MediaWiki:HyggshiNoLicenseWarning.js` |
| `HyggshiNoLicenseWarning.css` | `MediaWiki:HyggshiNoLicenseWarning.css` |
| `Common.js` | Loader snippet: add its contents to `MediaWiki:Common.js` |
| `Full.js` | All-in-one build (CSS + JS in one file): paste into `MediaWiki:Common.js` instead of using separate pages |

## Installation

1. Create `MediaWiki:HyggshiNoLicenseWarning.css` and paste `HyggshiNoLicenseWarning.css`.
2. Create `MediaWiki:HyggshiNoLicenseWarning.js` and paste `HyggshiNoLicenseWarning.js`.
3. Load both from `MediaWiki:Common.js` (the same loader is in `Common.js` in this folder):

```js
importArticles(
    { type: "style", articles: ["MediaWiki:HyggshiNoLicenseWarning.css"] },
    { type: "script", articles: ["MediaWiki:HyggshiNoLicenseWarning.js"] }
);
```

The script only runs on `Special:Upload` and `Special:MultipleUpload`.

> On Fandom, custom JavaScript must be approved by Fandom's review team before it runs for everyone. Until then it only runs for you in test mode.

## Configuration

Set options before the loader:

```js
window.HyggshiNoLicenseWarningConfig = {
    block: false,
    helpPage: "Project:Licensing",
    texts: { title: "Choose a license" }
};
```

| Option | Default | Description |
|--------|---------|-------------|
| `pages` | `["Upload", "MultipleUpload"]` | Special pages where the script runs |
| `block` | `false` | `true` removes the **Upload anyway** button |
| `showInlineHint` | `true` | Show the hint next to the license selector |
| `checkDescription` | `true` | Fallback check when there is no license selector |
| `emptyValues` | `["", "none", "unknown", "unspecified"]` | Selector values treated as "no license" |
| `helpPage` | `""` | Wiki page linked in the dialog |
| `texts` | see source | Dialog and hint texts (`title`, `message`, `helpLink`, `hint`, `choose`, `anyway`) |

Adjust `emptyValues` if your wiki's "no license" option uses a different value.

## Developer tools

```js
HyggshiNoLicenseWarningVersion         // installed version
HyggshiNoLicenseWarningAPI.destroy()   // remove the dialog and all listeners
```

## Limitations

- It protects the classic upload form (`Special:Upload`). Other upload dialogs (for example the editor's photo upload) are not covered.
- It is a reminder, not a security control: anyone can still upload via the API or with scripts disabled. Use the wiki's moderation tools to enforce licensing.

## Compatibility

ES5 syntax only (required by Fandom's JavaScript parser).

## License

Licensed under the [GNU General Public License v3.0](../LICENSE).
