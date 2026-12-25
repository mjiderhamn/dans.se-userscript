// ==UserScript==
// @name         dans.se – no inner table scroll
// @namespace    dans.se-userscript
// @version      1.0.0
// @description  Lets dans.se admin lists grow to full height so only the page scrolls, not the table.
// @match        https://dans.se/*
// @match        https://www.dans.se/*
// @run-at       document-start
// @grant        GM_addStyle
// ==/UserScript==

// The site wraps its data tables in .cwDataMatrixWrapper with
// `overflow: auto; max-height: 95vh`, which gives the table its own scrollbar
// inside the page. Removing both lets the table grow and the page scroll.
// The header row (thead.cwSticky, `position: sticky; top: 0`) then sticks to
// the top of the browser window instead of the top of the table box.
GM_addStyle(`
  .cwDataMatrixWrapper {
    overflow: visible !important;
    max-height: none !important;
  }
`);
