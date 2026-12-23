// pa11y-ci's sitemap reader loads cheerio through CommonJS and selects with
// `sitemapindex`, `sitemap > loc` and `url > loc`
// (https://github.com/pa11y/pa11y-ci/blob/5.0.0/bin/pa11y-ci.js#L202-L235).
// This repository overrides css-what, the selector parser under cheerio, and
// parse5, which cheerio loads, to majors their dependents were not released
// against, and nothing else here reaches either: the package passes page URLs
// to pa11y-ci's library, never a sitemap. This guards that cheerio still loads
// on the overrides and parses those selectors.

import { test } from "node:test";
import assert from "node:assert/strict";
import { requireFromPa11yCi } from "../../lib/browser.mjs";

// The copy pa11y-ci itself resolves, wherever npm places it.
const cheerio = requireFromPa11yCi("cheerio");

test("sitemap selectors: a sitemap index lists its child sitemaps", () => {
  const $ = cheerio.load(
    "<sitemapindex><sitemap><loc>https://a.test/one.xml</loc></sitemap>" +
      "<sitemap><loc>https://a.test/two.xml</loc></sitemap></sitemapindex>",
    { xmlMode: true },
  );
  assert.equal($("sitemapindex").length, 1);
  assert.deepEqual(
    $("sitemap > loc")
      .toArray()
      .map((element) => $(element).text()),
    ["https://a.test/one.xml", "https://a.test/two.xml"],
  );
});

test("sitemap selectors: a urlset yields each page and no nested loc", () => {
  const $ = cheerio.load(
    "<urlset><url><loc>https://a.test/</loc></url>" +
      "<url><loc>https://a.test/b</loc>" +
      "<image><loc>https://a.test/i.png</loc></image></url></urlset>",
    { xmlMode: true },
  );
  assert.equal($("sitemapindex").length, 0);
  assert.deepEqual(
    $("url > loc")
      .toArray()
      .map((element) => $(element).text()),
    ["https://a.test/", "https://a.test/b"],
  );
});
