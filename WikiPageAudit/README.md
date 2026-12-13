# WikiPageAudit

Quality checks for article pages, with a score and a checklist.

**Current version:** v1.0.0

## Where it runs

Normal views of pages in the audited namespaces (articles by default). An **Audit page** button appears at the bottom right.

## Features

- Missing category: fails when the page has no categories.
- Broken internal links: counts red links.
- Title: very long titles, lowercase first letter, extra spaces, trailing punctuation.
- Headings: H1 inside content, skipped levels (H2 to H4), duplicates, empty sections, very long or empty headings.
- Introduction: fails when there is no opening paragraph before the first heading, and warns when it is too short.
- Length and images: notes stubs and pages without images.
- Score from 0 to 100 with pass/warn/fail/info items and an **Edit page** link. Redirect pages are skipped.

## Files

| File | Wiki page |
|------|-----------|
| `HyggshiWikiPageAudit.js` | `MediaWiki:HyggshiWikiPageAudit.js` |
| `HyggshiWikiPageAudit.css` | `MediaWiki:HyggshiWikiPageAudit.css` |
| `Common.js` | Loader snippet: add its contents to `MediaWiki:Common.js` |
| `Full.js` | All-in-one build (CSS + JS in one file): paste into `MediaWiki:Common.js` instead of using separate pages |

## Installation

1. Create `MediaWiki:HyggshiWikiPageAudit.css` and paste `HyggshiWikiPageAudit.css`.
2. Create `MediaWiki:HyggshiWikiPageAudit.js` and paste `HyggshiWikiPageAudit.js`.
3. Load both from `MediaWiki:Common.js` (the same loader is in `Common.js` in this folder):

```js
importArticles(
    { type: "style", articles: ["MediaWiki:HyggshiWikiPageAudit.css"] },
    { type: "script", articles: ["MediaWiki:HyggshiWikiPageAudit.js"] }
);
```

Or use `Full.js` alone and skip steps 1 to 3. Use one method, not both. On Fandom, JS pages must be reviewed before they run for everyone; you see them yourself in test mode first.

## Configuration

Set `window.HyggshiWikiPageAuditConfig` before the script loads:

```js
window.HyggshiWikiPageAuditConfig = { namespaces: [0], minIntroWords: 15 };
```

| Option | Default | Description |
|--------|---------|-------------|
| `namespaces` | `[0]` | Namespace numbers to audit |
| `minIntroWords` | `15` | Shortest acceptable introduction |
| `minArticleWords` | `100` | Pages shorter than this are noted as stubs |
| `maxTitleLength` | `80` | Longest acceptable title |
| `maxHeadingLength` | `80` | Longest acceptable heading |
| `requireCategory` | `true` | Fail pages with no category |
| `checkImages` | `true` | Note pages with no image |

## API

`window.HyggshiWikiPageAuditAPI`: `audit(root, context)`, `run()`, `open()`, `destroy()`, `version`, `config`.

## Notes

Infoboxes, tables, navboxes and the table of contents are not counted as article text.

## License

GNU General Public License v3.0, see [`../LICENSE`](../LICENSE).
