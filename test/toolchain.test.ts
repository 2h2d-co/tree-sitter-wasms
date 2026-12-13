import assert from "node:assert/strict";
import test from "node:test";
import { binaryenVersion } from "../scripts/lib/toolchain.ts";

test("binaryenVersion removes the release tag that macOS binaries append", () => {
  assert.equal(binaryenVersion("wasm-opt version 134 (version_134.a)"), "wasm-opt version 134");
  assert.equal(binaryenVersion("wasm-opt version 133 (version_133)"), "wasm-opt version 133");
});

test("binaryenVersion keeps the Linux output unchanged", () => {
  assert.equal(binaryenVersion("wasm-opt version 134"), "wasm-opt version 134");
  assert.equal(binaryenVersion("wasm-opt version 134\n"), "wasm-opt version 134");
});

test("binaryenVersion rejects output it does not recognize", () => {
  for (const output of [
    "",
    "wasm-opt version",
    "wasm-opt version 134 (version_134.a) extra",
    "wasm-opt version 134 (nested (brackets))",
    "binaryen version 134",
  ]) {
    assert.throws(() => binaryenVersion(output), /Unrecognized wasm-opt version output/);
  }
});
