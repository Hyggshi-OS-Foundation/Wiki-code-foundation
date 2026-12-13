# WikitextAutocomplete

Suggestions while writing wikitext: template names, template parameters, namespaces, categories and internal links.

**Current version:** v1.0.0

## Where it runs

Edit pages whose content model is wikitext (articles, templates, user pages...). It does nothing on CSS/JS pages; use AutocompleteCSSJS there.

## Features

- Type `{{` and a few letters to get template names (from the wiki's `Template:` namespace), plus parser functions and magic words such as `#if:` and `PAGENAME`.
- After `{{Template|` it lists the template's parameters, read from the template source (`{{{param}}}`), and hides parameters you already used.
- Type `[[` and a few letters for internal links, namespaces (`Category:`, `File:`...) and page titles.
- `[[Category:` suggests existing categories; `[[File:` suggests files.
- Accepting a suggestion adds the closing `]]` or `}}` and places the caret in the right spot.
- Keyboard: Up/Down, Enter or Tab to accept, Esc to close. Mouse works too. Results are cached for 5 minutes.
- Dark mode and ARIA (`listbox`/`option`, `aria-activedescendant`) included.

## Files

| File | Wiki page |
|------|-----------|
| `HyggshiWikitextAutocomplete.js` | `MediaWiki:HyggshiWikitextAutocomplete.js` |
| `HyggshiWikitextAutocomplete.css` | `MediaWiki:HyggshiWikitextAutocomplete.css` |
| `Common.js` | Loader snippet: add its contents to `MediaWiki:Common.js` |
| `Full.js` | All-in-one build (CSS + JS in one file): paste into `MediaWiki:Common.js` instead of using separate pages |

## Installation

1. Create `MediaWiki:HyggshiWikitextAutocomplete.css` and paste `HyggshiWikitextAutocomplete.css`.
2. Create `MediaWiki:HyggshiWikitextAutocomplete.js` and paste `HyggshiWikitextAutocomplete.js`.
3. Load both from `MediaWiki:Common.js` (the same loader is in `Common.js` in this folder):

```js
importArticles(
    { type: "style", articles: ["MediaWiki:HyggshiWikitextAutocomplete.css"] },
    { type: "script", articles: ["MediaWiki:HyggshiWikitextAutocomplete.js"] }
);
```

Or use `Full.js` alone and skip steps 1 to 3. Use one method, not both. On Fandom, JS pages must be reviewed before they run for everyone; you see them yourself in test mode first.

## Configuration

Set `window.HyggshiWikitextAutocompleteConfig` before the script loads:

```js
window.HyggshiWikitextAutocompleteConfig = { maxItems: 8, extraTemplates: ["Infobox character"] };
```

| Option | Default | Description |
|--------|---------|-------------|
| `debounceMs` | `180` | Delay after typing before searching |
| `maxItems` | `8` | Maximum suggestions |
| `minChars` | `1` | Characters needed before title search |
| `suggestNamespaces` | `true` | Offer namespace names in links |
| `suggestMagicWords` | `true` | Offer parser functions and magic words |
| `extraTemplates` | `[]` | Template names always offered |
| `acceptKeys` | `["Enter","Tab"]` | Keys that accept a suggestion |

## API

`window.HyggshiWikitextAutocompleteAPI`: `parseContext(text, caret)`, `suggest(context)`, `trigger()`, `destroy()`, `version`, `config`.

## Notes

Needs the plain wikitext editor (`textarea#wpTextbox1`). It does not work in VisualEditor. Template parameters come from `{{{...}}}` in the template source, so templates that build parameter names dynamically may show fewer suggestions.

## License

GNU General Public License v3.0, see [`../LICENSE`](../LICENSE).
