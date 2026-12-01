# LinkWarning

Shows a confirmation dialog before visitors leave the wiki through an external link.

**Current version:** v1.0.0

## Features

- Warns on external `http`/`https` links inside page content; internal links, `#anchors` and `mailto:` are never touched.
- The dialog shows the destination host and full URL, with **Stay here** (default focus) and **Continue**.
- Optional "Don't warn me again for this site" checkbox, stored in `localStorage` per visitor.
- Trusted domains list (subdomains included). Links to other Fandom wikis are trusted by default.
- Ctrl/Cmd/Shift click and middle click are also checked, and open the destination in a new tab when confirmed.
- Focus is trapped inside the dialog, Esc closes it, and focus is restored. Dark mode, mobile bottom sheet and reduced-motion support included.
- Add the class `hsi-lw-ignore` to any element to skip the links inside it.

## Files

| File | Wiki page |
|------|-----------|
| `HyggshiLinkWarning.js` | `MediaWiki:HyggshiLinkWarning.js` |
| `HyggshiLinkWarning.css` | `MediaWiki:HyggshiLinkWarning.css` |
| `Common.js` | Loader snippet: add its contents to `MediaWiki:Common.js` |
| `Full.js` | All-in-one build (CSS + JS in one file): paste into `MediaWiki:Common.js` instead of using separate pages |

## Installation

1. Create `MediaWiki:HyggshiLinkWarning.css` and paste `HyggshiLinkWarning.css`.
2. Create `MediaWiki:HyggshiLinkWarning.js` and paste `HyggshiLinkWarning.js`.
3. Load both from `MediaWiki:Common.js` (the same loader is in `Common.js` in this folder):

```js
importArticles(
    { type: "style", articles: ["MediaWiki:HyggshiLinkWarning.css"] },
    { type: "script", articles: ["MediaWiki:HyggshiLinkWarning.js"] }
);
```

Or use `Full.js` alone and skip steps 1 to 3. Use one method, not both.

## Configuration

Set `window.HyggshiLinkWarningConfig` before the script loads:

```js
window.HyggshiLinkWarningConfig = {
    trustedDomains: ["github.com", "example.org"],
    allowRemember: true,
    warnOtherFandomWikis: false,
    openInNewTab: true,
    texts: { title: "You are leaving this wiki" }
};
```

| Option | Default | Description |
|--------|---------|-------------|
| `containers` | content selectors | Only links inside these elements are checked |
| `trustedDomains` | `[]` | Hosts that never warn (subdomains included) |
| `allowRemember` | `true` | Show the "don't warn again" checkbox |
| `warnOtherFandomWikis` | `false` | Also warn for other `*.fandom.com` wikis |
| `openInNewTab` | `true` | Open confirmed links in a new tab |
| `ignoreSelector` | edit links, TOC | Skip links inside these elements |
| `texts` | English | Dialog strings |

## API

`window.HyggshiLinkWarningAPI`: `version`, `config`, `trust(host)`, `forget([host])`, `trusted()`, `destroy()`.

## License

GNU General Public License v3.0, see [`../LICENSE`](../LICENSE).
