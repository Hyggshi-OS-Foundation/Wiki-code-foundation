/* Copyright (C) 2026 Hyggshi (Nguyễn Minh Phúc)
 * Licensed under the GNU General Public License v3.0.
 * See https://www.gnu.org/licenses/gpl-3.0.html
 *
 * Hyggshi BrokenLinkChecker v1.0.0
 * Finds internal links that point to pages that do not exist, shows where they
 * appear (section) and gives one-click links to create the page or edit the section.
 * ES5 syntax only (Fandom's JS parser rejects newer syntax).
 */
(function () {
    "use strict";

    if (window.HyggshiBrokenLinkChecker) { return; }
    if (!window.mw || !mw.config || typeof document === "undefined") { return; }

    var VERSION = "1.0.0";

    var DEFAULTS = {
        contentSelector: "#mw-content-text, .page-content",
        ignoreSelector: ".mw-editsection, .toc, #toc, .printfooter, #catlinks, .hsi-blc-ignore",
        verifyWithApi: true,    // double-check titles with the API (catches stale red/blue links)
        batchSize: 50,
        autoScan: true,         // count red links on page load for the button badge
        namespaces: null,       // null = every content page; or an array of namespace numbers
        texts: {
            button: "Links",
            title: "Broken links",
            none: "No broken links found.",
            scanning: "Checking links...",
            close: "Close",
            show: "Show",
            create: "Create page",
            editSection: "Edit section",
            intro: "Introduction",
            stale: "Exists now: purge the page to refresh this link",
            apiFailed: "Could not verify with the API; showing red links only."
        }
    };

    function merge(base, extra) {
        var out = {}, k;
        for (k in base) { if (Object.prototype.hasOwnProperty.call(base, k)) { out[k] = base[k]; } }
        if (extra && typeof extra === "object") {
            for (k in extra) {
                if (!Object.prototype.hasOwnProperty.call(extra, k)) { continue; }
                out[k] = (base[k] && typeof base[k] === "object" && !(base[k] instanceof Array) &&
                    extra[k] && typeof extra[k] === "object") ? merge(base[k], extra[k]) : extra[k];
            }
        }
        return out;
    }

    var CONFIG = merge(DEFAULTS, window.HyggshiBrokenLinkCheckerConfig);
    var ns = mw.config.get("wgNamespaceNumber");
    if (ns < 0) { return; }
    if (CONFIG.namespaces && CONFIG.namespaces.indexOf(ns) === -1) { return; }

    var listeners = [], button = null, badge = null, panel = null, lastScan = null, highlighted = null;

    function listen(target, type, fn, capture) {
        target.addEventListener(type, fn, !!capture);
        listeners.push({ t: target, y: type, f: fn, c: !!capture });
    }

    function el(tag, cls, text) {
        var node = document.createElement(tag);
        if (cls) { node.className = cls; }
        if (text !== undefined) { node.appendChild(document.createTextNode(text)); }
        return node;
    }

    function matches(node, selector) {
        var fn = node.matches || node.msMatchesSelector || node.webkitMatchesSelector;
        return !!fn && fn.call(node, selector);
    }

    function inside(node, selector) {
        while (node && node.nodeType === 1) {
            if (matches(node, selector)) { return true; }
            node = node.parentNode;
        }
        return false;
    }

    /* ---------- link -> title ---------- */

    function titleFromLink(a) {
        var url;
        try { url = new URL(a.href, location.href); } catch (e) { return ""; }
        if (url.origin !== location.origin) { return ""; }
        var title = "";
        if (url.pathname.slice(-10) === "/index.php") {
            title = url.searchParams.get("title") || "";
        } else {
            var i = url.pathname.indexOf("/wiki/");
            if (i === -1) { return ""; }
            try { title = decodeURIComponent(url.pathname.substring(i + 6)); } catch (e2) { return ""; }
        }
        title = title.replace(/_/g, " ").trim();
        if (/^(Special|Media):/i.test(title)) { return ""; }
        return title;
    }

    function isRedLink(a) {
        if (matches(a, "a.new")) { return true; }
        try {
            var u = new URL(a.href, location.href);
            return u.searchParams.get("redlink") === "1";
        } catch (e) { return false; }
    }

    /* ---------- scanning ---------- */

    function isRealHeading(h) {
        return !matches(h, ".portable-infobox *, aside *, .toc *, #toc *, #mw-toc-heading, .mw-toc-heading") &&
            h.className.indexOf("pi-") === -1;
    }

    function headingLabel(h) {
        var clone = h.cloneNode(true), junk = clone.querySelectorAll(".mw-editsection"), i;
        for (i = 0; i < junk.length; i++) { junk[i].parentNode.removeChild(junk[i]); }
        return (clone.textContent || "").replace(/\s+/g, " ").trim();
    }

    // Returns every internal link in the content with its section.
    function collect(root) {
        var nodes = root.querySelectorAll("h1, h2, h3, h4, h5, h6, a[href]");
        var out = [], section = { index: 0, label: CONFIG.texts.intro }, counter = 0, i, node;
        for (i = 0; i < nodes.length; i++) {
            node = nodes[i];
            if (/^H[1-6]$/.test(node.tagName)) {
                if (isRealHeading(node)) { counter++; section = { index: counter, label: headingLabel(node) }; }
                continue;
            }
            if (inside(node, CONFIG.ignoreSelector)) { continue; }
            var title = titleFromLink(node);
            if (!title) { continue; }
            if (node.getAttribute("href").charAt(0) === "#") { continue; }
            out.push({
                el: node,
                title: title,
                text: (node.textContent || "").replace(/\s+/g, " ").trim(),
                red: isRedLink(node),
                section: section
            });
        }
        return out;
    }

    function findRoot() {
        var parts = CONFIG.contentSelector.split(","), i, node;
        for (i = 0; i < parts.length; i++) {
            node = document.querySelector(parts[i].trim());
            if (node) { return node; }
        }
        return null;
    }

    function apiUrl() {
        try { return mw.util.wikiScript("api"); } catch (e) { return "/api.php"; }
    }

    // Asks the API which of the titles are missing. Resolves to a map title -> true (missing).
    function lookupMissing(titles) {
        var batches = [], i, size = CONFIG.batchSize;
        for (i = 0; i < titles.length; i += size) { batches.push(titles.slice(i, i + size)); }
        var missing = {}, existing = {};

        return batches.reduce(function (chain, batch) {
            return chain.then(function () {
                var qs = new URLSearchParams({
                    action: "query", format: "json", formatversion: "2",
                    titles: batch.join("|"), redirects: "1"
                }).toString();
                return fetch(apiUrl() + "?" + qs, { credentials: "same-origin" })
                    .then(function (r) { if (!r.ok) { throw new Error("HTTP " + r.status); } return r.json(); })
                    .then(function (data) {
                        if (data.error || !data.query) { throw new Error("API error"); }
                        var norm = {}, k, pages = data.query.pages || [];
                        (data.query.normalized || []).forEach(function (n) { norm[n.to] = n.from; });
                        var redirectFrom = {};
                        (data.query.redirects || []).forEach(function (r) { redirectFrom[r.to] = r.from; });
                        pages.forEach(function (p) {
                            var name = p.title, from = norm[name] || name;
                            if (p.missing || p.invalid) { missing[name] = true; missing[from] = true; }
                            else { existing[name] = true; existing[from] = true; }
                            if (redirectFrom[name]) {
                                // A link to a redirect is broken when the redirect target is missing.
                                var map = (p.missing || p.invalid) ? missing : existing;
                                map[redirectFrom[name]] = true;
                            }
                        });
                    });
            });
        }, Promise.resolve()).then(function () { return { missing: missing, existing: existing }; });
    }

    function scan(withApi) {
        var root = findRoot();
        if (!root) { return Promise.resolve({ items: [], apiFailed: false }); }
        var links = collect(root);
        var apiFailed = false;

        function finish(info) {
            var items = [], i, l;
            for (i = 0; i < links.length; i++) {
                l = links[i];
                var missingByApi = info && info.missing[l.title];
                var existsByApi = info && info.existing[l.title];
                if (l.red && existsByApi) {
                    items.push({ link: l, kind: "stale" });
                } else if (l.red || missingByApi) {
                    items.push({ link: l, kind: "missing" });
                }
            }
            return { items: items, apiFailed: apiFailed };
        }

        if (!withApi || !CONFIG.verifyWithApi || typeof fetch !== "function" || typeof URLSearchParams !== "function") {
            return Promise.resolve(finish(null));
        }

        var unique = [], seen = {}, j;
        for (j = 0; j < links.length; j++) {
            if (!seen[links[j].title]) { seen[links[j].title] = true; unique.push(links[j].title); }
        }
        return lookupMissing(unique).then(finish, function () { apiFailed = true; return finish(null); });
    }

    /* ---------- UI ---------- */

    function setBadge(count) {
        if (!badge) { return; }
        badge.textContent = String(count);
        badge.className = "hsi-blc-badge" + (count ? " hsi-blc-has" : "");
    }

    function clearHighlight() {
        if (highlighted) { highlighted.className = highlighted.className.replace(/\s*hsi-blc-flash/g, ""); highlighted = null; }
    }

    function showLink(a) {
        clearHighlight();
        try { a.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) { a.scrollIntoView(); }
        a.className += " hsi-blc-flash";
        highlighted = a;
        setTimeout(clearHighlight, 2600);
    }

    function editUrl(title, extra) {
        var params = { action: "edit" }, k;
        for (k in extra) { if (Object.prototype.hasOwnProperty.call(extra, k)) { params[k] = extra[k]; } }
        try { return mw.util.getUrl(title, params); } catch (e) { return "?title=" + encodeURIComponent(title) + "&action=edit"; }
    }

    function closePanel() {
        if (!panel) { return; }
        document.removeEventListener("keydown", panel.onKey, true);
        panel.root.parentNode.removeChild(panel.root);
        panel = null;
        clearHighlight();
        if (button) { button.focus(); }
    }

    function renderItems(listEl, result) {
        var T = CONFIG.texts;
        while (listEl.firstChild) { listEl.removeChild(listEl.firstChild); }
        if (!result.items.length) {
            listEl.appendChild(el("li", "hsi-blc-none", T.none));
            return;
        }
        var page = mw.config.get("wgPageName");
        result.items.forEach(function (item) {
            var l = item.link;
            var li = el("li", "hsi-blc-item" + (item.kind === "stale" ? " hsi-blc-stale" : ""));
            li.appendChild(el("div", "hsi-blc-target", l.title));
            li.appendChild(el("div", "hsi-blc-where",
                (l.text && l.text !== l.title ? "\"" + l.text + "\" · " : "") + l.section.label));
            if (item.kind === "stale") { li.appendChild(el("div", "hsi-blc-note", T.stale)); }

            var actions = el("div", "hsi-blc-actions");
            var show = el("button", "hsi-blc-btn", T.show);
            show.type = "button";
            show.addEventListener("click", function () { showLink(l.el); });
            actions.appendChild(show);

            if (item.kind === "missing") {
                var create = el("a", "hsi-blc-btn", T.create);
                create.href = editUrl(l.title, { redlink: "1" });
                actions.appendChild(create);
            }
            var edit = el("a", "hsi-blc-btn", T.editSection);
            edit.href = editUrl(page, { section: String(l.section.index) });
            actions.appendChild(edit);

            li.appendChild(actions);
            listEl.appendChild(li);
        });
    }

    function openPanel() {
        closePanel();
        var T = CONFIG.texts;
        var root = el("aside", "hsi-blc-panel");
        root.setAttribute("role", "dialog");
        root.setAttribute("aria-label", T.title);
        var head = el("div", "hsi-blc-head");
        var title = el("strong", "hsi-blc-title", T.title);
        var close = el("button", "hsi-blc-close", T.close);
        close.type = "button";
        close.addEventListener("click", closePanel);
        head.appendChild(title);
        head.appendChild(close);
        var status = el("p", "hsi-blc-status", T.scanning);
        status.setAttribute("role", "status");
        var list = el("ul", "hsi-blc-list");
        root.appendChild(head);
        root.appendChild(status);
        root.appendChild(list);

        function onKey(e) { if (e.key === "Escape" || e.key === "Esc") { e.preventDefault(); closePanel(); } }
        document.addEventListener("keydown", onKey, true);
        document.body.appendChild(root);
        panel = { root: root, onKey: onKey };
        close.focus();

        scan(true).then(function (result) {
            lastScan = result;
            if (!panel || panel.root !== root) { return; }
            var count = result.items.length;
            status.textContent = count + " broken link" + (count === 1 ? "" : "s") +
                (result.apiFailed ? " · " + T.apiFailed : "");
            setBadge(count);
            renderItems(list, result);
        });
    }

    function destroy() {
        closePanel();
        for (var i = 0; i < listeners.length; i++) {
            listeners[i].t.removeEventListener(listeners[i].y, listeners[i].f, listeners[i].c);
        }
        listeners = [];
        if (button && button.parentNode) { button.parentNode.removeChild(button); }
        window.HyggshiBrokenLinkChecker = false;
    }

    function init() {
        window.HyggshiBrokenLinkCheckerAPI = {
            version: VERSION, config: CONFIG, scan: scan, collect: collect, open: openPanel, destroy: destroy
        };
        if (mw.config.get("wgAction") !== "view") { return; }
        button = el("button", "hsi-blc-button", CONFIG.texts.button + " ");
        button.type = "button";
        badge = el("span", "hsi-blc-badge", "0");
        button.appendChild(badge);
        listen(button, "click", openPanel);
        document.body.appendChild(button);
        if (CONFIG.autoScan) {
            scan(false).then(function (result) { lastScan = result; setBadge(result.items.length); });
        }
    }

    window.HyggshiBrokenLinkChecker = true;
    window.HyggshiBrokenLinkCheckerVersion = VERSION;

    if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", init); }
    else { init(); }
})();
