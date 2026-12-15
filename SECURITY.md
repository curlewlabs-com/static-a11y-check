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
