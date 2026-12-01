# AutocompleteCSSJS

Code autocomplete for the CSS and JavaScript edit pages of a MediaWiki or Fandom wiki (for example `MediaWiki:Common.css` and `MediaWiki:Common.js`).

**Current version:** v1.0.0

## Features

- **CSS:** properties (inserted as `property: ;` with the cursor inside), values, `rgb()`/`var()`/`calc()` style functions, at-rules (`@media`, `@keyframes`, `@font-face`, ...) and pseudo-classes.
- **JavaScript:** keywords, browser APIs, the MediaWiki API (`mw.config.get`, `mw.util.addCSS`, `mw.hook`, `importArticles`, ...) and snippets (`iife`, `hook`, `onready`, `trycatch`, `forloop`, `fn`, `importarticles`).
- Context aware: no suggestions inside comments or strings, and in CSS it knows whether you are writing a property, a value, a selector or a nested `@media` rule.
- ES5 only: JavaScript suggestions never offer `let`, `const` or `async`, because Fandom's JavaScript parser rejects them.
- Keyboard friendly and screen-reader aware (`aria-autocomplete`, `aria-activedescendant`).
- Dark mode, smooth animation, and reduced-motion support.
- Best-effort support for the Ace editor when its `language_tools` extension is available.

## Keys

| Key | Action |
|-----|--------|
| `Ctrl` + `Space` | Open suggestions |
| `↑` / `↓` | Move through the list |
| `Tab` / `Enter` | Accept the selected suggestion |
| `Esc` | Close the list |

## Files

| File | Wiki page |
|------|-----------|
| `HyggshiAutocomplete.js` | `MediaWiki:HyggshiAutocomplete.js` |
| `HyggshiAutocomplete.css` | `MediaWiki:HyggshiAutocomplete.css` |
| `Common.js` | Loader snippet: add its contents to `MediaWiki:Common.js` |
| `Full.js` | All-in-one build (CSS + JS in one file): paste into `MediaWiki:Common.js` instead of using separate pages |

## Installation

1. Create `MediaWiki:HyggshiAutocomplete.css` and paste `HyggshiAutocomplete.css`.
2. Create `MediaWiki:HyggshiAutocomplete.js` and paste `HyggshiAutocomplete.js`.
3. Load both from `MediaWiki:Common.js` (the same loader is in `Common.js` in this folder):

```js
importArticles(
    { type: "style", articles: ["MediaWiki:HyggshiAutocomplete.css"] },
    { type: "script", articles: ["MediaWiki:HyggshiAutocomplete.js"] }
);
```

The script only runs while you are editing a CSS or JavaScript page, so it adds no cost on normal pages.

> On Fandom, custom JavaScript must be approved by Fandom's review team before it runs for everyone. Until then it only runs for you in test mode.

## Configuration

Set options before the loader:

```js
window.HyggshiAutocompleteConfig = {
    minChars: 2,
    maxItems: 8,
    acceptKeys: ["Tab", "Enter"],
    extraWords: ["--my-color", "myHelper"]
};
```

| Option | Default | Description |
|--------|---------|-------------|
| `minChars` | `2` | Characters typed before suggestions appear |
| `maxItems` | `8` | Maximum suggestions shown |
| `acceptKeys` | `["Tab", "Enter"]` | Keys that accept the selected suggestion |
| `extraWords` | `[]` | Your own words (CSS variables, helper functions, ...) |

## Developer tools

```js
HyggshiAutocompleteVersion          // installed version
HyggshiAutocompleteAPI.trigger()    // open suggestions at the caret
HyggshiAutocompleteAPI.destroy()    // remove the list and all listeners
```

## Compatibility

- ES5 syntax only (required by Fandom's JavaScript parser).
- Needs a plain `textarea#wpTextbox1` editor. If the wiki replaces it with the Ace editor, the script uses Ace's own completion only when `ace/ext/language_tools` is loaded; otherwise it stays idle.

## License

Licensed under the [GNU General Public License v3.0](../LICENSE).
