# WikiCodeLint

Checks CSS and JavaScript on MediaWiki edit pages and shows problems by line and column.

**Current version:** v1.0.0

## Where it runs

Edit pages of CSS and JavaScript pages (for example `MediaWiki:Common.js`, `MediaWiki:Common.css`). A lint panel appears under the editor and updates as you type.

## Features

- Syntax structure: unbalanced or unclosed `()`, `[]`, `{}`, unterminated strings, unclosed comments.
- ES5 compatibility (JS): reports `let`/`const`, arrow functions, template literals, classes, `async`/`await`, spread/rest, `for...of`, `?.`, `??`, `**` and ES modules, the syntax Fandom's JS parser rejects.
- Warns about ES6+ runtime APIs such as `Object.assign`, `.includes()` and `new Map` (valid syntax, but missing in ES5 engines).
- Undeclared variables (JS): flags identifiers never declared in the file, with a built-in list of browser and MediaWiki globals.
- CSS: missing `;`, missing `:`, empty values, `!important` typos, unbalanced parentheses, duplicate declarations, late `@import`, and constructs MediaWiki blocks (`expression()`, `javascript:`, `behavior`).
- Every issue shows `line:column`. Click it to jump to that spot in the editor.
- Dark mode included.

## Files

| File | Wiki page |
|------|-----------|
| `HyggshiWikiCodeLint.js` | `MediaWiki:HyggshiWikiCodeLint.js` |
| `HyggshiWikiCodeLint.css` | `MediaWiki:HyggshiWikiCodeLint.css` |
| `Common.js` | Loader snippet: add its contents to `MediaWiki:Common.js` |
| `Full.js` | All-in-one build (CSS + JS in one file): paste into `MediaWiki:Common.js` instead of using separate pages |

## Installation

1. Create `MediaWiki:HyggshiWikiCodeLint.css` and paste `HyggshiWikiCodeLint.css`.
2. Create `MediaWiki:HyggshiWikiCodeLint.js` and paste `HyggshiWikiCodeLint.js`.
3. Load both from `MediaWiki:Common.js` (the same loader is in `Common.js` in this folder):

```js
importArticles(
    { type: "style", articles: ["MediaWiki:HyggshiWikiCodeLint.css"] },
    { type: "script", articles: ["MediaWiki:HyggshiWikiCodeLint.js"] }
);
```

Or use `Full.js` alone and skip steps 1 to 3. Use one method, not both. On Fandom, JS pages must be reviewed before they run for everyone; you see them yourself in test mode first.

## Configuration

Set `window.HyggshiWikiCodeLintConfig` before the script loads:

```js
window.HyggshiWikiCodeLintConfig = { es5: true, checkUndeclared: true, globals: ["myGlobal"] };
```

| Option | Default | Description |
|--------|---------|-------------|
| `es5` | `true` | Report ES6+ syntax as errors |
| `checkUndeclared` | `true` | Report undeclared identifiers |
| `checkRuntimeApis` | `true` | Note ES6+ runtime APIs |
| `globals` | `[]` | Extra known global names |
| `debounceMs` | `400` | Delay after typing |
| `maxIssues` | `200` | Stop after this many issues |

## API

`window.HyggshiWikiCodeLintAPI`: `lint(code, "js" | "css")` returns an array of `{severity, line, col, offset, length, message, rule}`. Also `lintJs`, `lintCss`, `destroy()`, `version`, `config`.

## Notes

This is a fast heuristic linter, not a full parser. A clean result does not guarantee that Fandom accepts the file, and the undeclared-variable check can give false positives (for example a variable defined by another script: add it to `globals`). Scope is per file, not per function.

## License

GNU General Public License v3.0, see [`../LICENSE`](../LICENSE).
