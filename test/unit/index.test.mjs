import assert from "node:assert/strict";
import { test } from "node:test";
import * as api from "@curlewlabs-com/static-a11y-check";

test("the package entry exposes only the supported programmatic API", () => {
  // An internal helper exported here becomes part of the caller's contract.
  assert.deepEqual(Object.keys(api), [
    "printReport",
    "runChecks",
    "runFailed",
    "startStaticServer",
  ]);
  for (const entry of Object.values(api)) {
    assert.equal(typeof entry, "function");
  }
});
