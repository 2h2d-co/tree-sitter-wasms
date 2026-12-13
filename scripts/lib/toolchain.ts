const binaryenVersionPattern = /^wasm-opt version (\d+)(?: \([^()]*\))?$/;

/**
 * Returns the platform-independent part of `wasm-opt --version` output.
 *
 * Binaryen's macOS release binaries append the release tag in brackets, such as
 * `wasm-opt version 134 (version_134.a)`, while the Linux binaries print only
 * `wasm-opt version 134`. The manifest must not depend on the build platform.
 */
export function binaryenVersion(versionOutput: string): string {
  const match = binaryenVersionPattern.exec(versionOutput.trim());
  if (!match) {
    throw new Error(`Unrecognized wasm-opt version output: ${versionOutput}`);
  }
  return `wasm-opt version ${match[1]}`;
}
