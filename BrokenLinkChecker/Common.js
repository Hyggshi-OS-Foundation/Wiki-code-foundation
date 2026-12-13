/* Hyggshi BrokenLinkChecker loader */
(function () {
    var JS_PAGE = "MediaWiki:HyggshiBrokenLinkChecker.js";
    var CSS_PAGE = "MediaWiki:HyggshiBrokenLinkChecker.css";

    // Optional config goes here, before loading:
    // window.HyggshiBrokenLinkCheckerConfig = { verifyWithApi: true, autoScan: true };

    if (typeof importArticles === "function") {
        importArticles(
            { type: "style", articles: [CSS_PAGE] },
            { type: "script", articles: [JS_PAGE] }
        );
        return;
    }

    // Fallback if ImportJS is unavailable.
    mw.loader.using("mediawiki.util").then(function () {
        mw.loader.load(
            "/load.php?mode=articles&articles=" + encodeURIComponent(CSS_PAGE) + "&only=styles",
            "text/css"
        );
        mw.loader.load(
            "/load.php?mode=articles&articles=" + encodeURIComponent(JS_PAGE) + "&only=scripts"
        );
    });
})();
