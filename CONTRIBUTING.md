# Contributing

Thanks for your interest in improving `static-a11y-check`. It is a focused
tool, so the bar for a change is "does this make the checks catch more real
accessibility failures, or report them more clearly, without letting a broken
run read as green". Bug fixes and clearer docs are
all welcome.

## Before a large change

Open an issue describing the problem first. The run's verdict rests on a few
invariants - a technical failure counts as a failure, a page that fails a state
stops counting as a pass, the state pass proves forcing works before trusting
any page - so a short discussion up front saves rework.

## Running the checks

These are the checks CI runs on every push and pull request:

```sh
npm ci
npm test            # unit tests, no browser
npm run test:e2e    # the command against fixture sites, in puppeteer's browser
```

If `npm ci` held back puppeteer's install script, fetch its browser with
`node node_modules/puppeteer/install.mjs` before the end-to-end suite.

eslint runs in CI through ci-baseline. To run the same check locally, after
installing dependencies: `<a ci-baseline checkout>/lib/lint-local.sh`. It runs
the ci-baseline commit this repository's workflows pin.

## Conventions

- **Tests ship with the change.** A bug fix or feature includes a test in the
  same pull request.
- **Prove it in a browser.** Whether a state was forced, or a page was scored,
  only a real browser shows. A change to the state pass needs a fixture page
  that the change makes pass or fail in the end-to-end suite.
- **No change-detector tests.** A test that pins an exact log string or a whole
  record fails on every legitimate edit while catching nothing. Test the
  invariant instead.
- **Pin dependencies exactly.** `package.json` and the workflow pins are exact
  versions, and actions are pinned by commit. Match that when adding any.
- **Comments explain _why_, not _what_.**
- **Keep tracked text ASCII.** Use plain hyphens, `->`, and words instead of
  Unicode punctuation.

## Submitting

Keep each pull request focused on one change, make sure CI passes, and describe
the _why_ in the PR body.

## Releasing

A patch or minor release needs no approval: whoever cuts it follows the steps
below in order, on a `main` commit whose required checks have passed. A major
version, a 1.0, or a minor before 1.0 that changes an interface consumers use
needs the maintainer's explicit approval before its tag is pushed.

Releases use fixed `vMAJOR.MINOR.PATCH` tags. The repository blocks updates and
deletions of those tags, and publishing the GitHub Release makes its tag and
release assets immutable. After merging the release commit to `main`, tag it,
build the package with `npm pack`, and create the release as a draft with the
tarball attached. Under an `Install` heading in the draft notes, include the
README's `npm install --save-dev` command with the exact tag and attached
tarball filename. Check the draft, then publish it.

## License

By submitting a contribution for inclusion in this project, you agree that it
is licensed under the MIT and Apache-2.0 licenses, as the README's License
section describes, without any additional terms or conditions.
