// us-template#21: a template without "type": "module" runs its scripts through tsx, which loads the template's .ts
// files as CommonJS, so `require('@supersuit/home-screen-app')` must resolve. The exports map had only an `import`
// condition, and the require died with ERR_PACKAGE_PATH_NOT_EXPORTED. `default` is the fallback every resolver takes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

test("the root export has a default condition, so a require resolves", () => {
  const root = pkg.exports["."];
  assert.ok(root && typeof root === "object", "the root export is a conditions object");
  assert.equal(root.default, root.import, "default points at the same file as import");
});

test("require() of the package by name resolves to the module file", () => {
  const require = createRequire(new URL("../package.json", import.meta.url));
  const resolved = require.resolve("@supersuit/home-screen-app");
  assert.match(resolved, /src[\\/]index\.mjs$/);
});
