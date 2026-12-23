# Security Policy

`static-a11y-check` runs a browser over a site you point it at and serves that
site's directory on a loopback port for the length of the run. Its security
surface is that server - it answers only on `127.0.0.1`, only with regular
files, and refuses a request path whose `..` segments climb out of the site
directory - and the browser it launches, which loads the site's own pages and
whatever they load. A symlink inside the site directory is followed, wherever
it points, so a site directory should not hold links to files you would not
serve.

## Supported versions

This is a pre-1.0 project: fixes land on `main` and in the latest tagged
release. There are no maintained older release branches.

## Dependency advisories

`npm audit` can report GHSA-c6wh-w8c3-cv3g through `pa11y-ci -> globby -> glob`.
This package passes explicit page URLs to the pa11y-ci 5.0.0 library entry
point. The glob call is in that version's standalone CLI, so filesystem
`ignore` and `root` options never reach glob through this package. This entry
applies until the package adopts a pa11y-ci release that drops glob 7 and
resolves the advisory.
[GitHub advisory](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g),
[pa11y-ci library](https://github.com/pa11y/pa11y-ci/blob/5.0.0/lib/pa11y-ci.js#L63-L82),
[pa11y-ci CLI](https://github.com/pa11y/pa11y-ci/blob/5.0.0/bin/pa11y-ci.js#L61-L72)

pa11y-ci 5.0.0 brings css-what 6 through `cheerio -> cheerio-select`, which
GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942 and GHSA-9j36-46c5-8qff report as
fixed in css-what 8.1.0. cheerio-select's main branch takes css-what 8.1.0
([cheerio-select#1287](https://github.com/cheeriojs/cheerio-select/pull/1287)),
but no release carries it yet, so this repository's `package.json` overrides
css-what to 8.1.0, and its tests run on that;
`test/unit/sitemap-selectors.test.mjs` exercises the selectors pa11y-ci's
sitemap reader parses with it. npm applies an override only in the project that
declares it, so a project installing this package resolves css-what 6 unless it
declares the same override. The override goes once a fresh resolution without
it (remove it, delete `node_modules` and `package-lock.json`, `npm install`)
makes `npm ls css-what` list 8.1.0 or later under cheerio-select and css-select
alike.

cheerio 1.2.0 also brings parse5 7, which GHSA-wp8c-jm64-5g84 reports as fixed
in parse5 8.1.1, and domutils 3, which GHSA-67qx-9g9r-35qr,
GHSA-42h4-gpjh-8xhf, GHSA-qx47-vpjg-465w, GHSA-f3vc-4w2g-4762,
GHSA-5pwf-qwq7-cwxj and GHSA-pvqx-4ghw-x6gp report as fixed in domutils 4.1.0.
cheerio's main branch takes both
([package.json](https://github.com/cheeriojs/cheerio/blob/3efa2b905b518818ea9ac26213bddb05dca8c06c/package.json#L116-L119)),
but no release carries them yet. This package never loads cheerio: the only
code in its install that does is pa11y-ci's standalone CLI, whose sitemap
reader parses a sitemap with it, and this package calls the library entry point
with page URLs instead.
[pa11y-ci sitemap reader](https://github.com/pa11y/pa11y-ci/blob/5.0.0/bin/pa11y-ci.js#L202-L235)

`package.json` overrides parse5 to 8.1.1, and the sitemap selector tests load
cheerio, and parse5 with it, on that override. It goes on the terms the
css-what override does, once `npm ls parse5` lists 8.1.1 or later under cheerio,
parse5-htmlparser2-tree-adapter and parse5-parser-stream alike. No override
reaches the domutils fix: on domutils 4, which is ESM-only and dropped
deprecated functions, css-select 5, cheerio 1.2.0's selector engine, fails with
`adapter.isTag is not a function`, and so do the sitemap selector tests. This
domutils entry applies until the package adopts a pa11y-ci release whose
cheerio takes domutils 4.1.0 or later.

## Reporting a vulnerability

Report security issues **privately** - do not open a public issue. Use GitHub's
private vulnerability reporting: open the repository's **Security** tab and
choose **"Report a vulnerability"**, which opens a private advisory visible only
to the maintainers.

Helpful details to include:

- Node version and operating system
- The exact command and configuration
- What you observed versus expected
- A minimal reproduction, if you have one

This is a small project, so responses are best-effort rather than on a fixed
SLA; we will acknowledge and work toward a fix as soon as we reasonably can.

## Scope

In scope: the static server answering on another interface, or serving a path
outside the site directory other than through a symlink the site holds; and a
run that reports a pass for a page it did not check.

Out of scope: what the site's own pages do in the browser. The checks run the
pages you give them; run them only on sites you trust to execute on that host.
