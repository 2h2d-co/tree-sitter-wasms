# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [0.2.5] - 2027-01-02

### Changed

- Update c-sharp: v0.25.0 (3db5b2b504ca) to v0.25.1 (5d0a9d993d8b).

### Changed

- Rebuild all grammar WASMs with Tree-sitter 0.27.3 and wasi-sdk 35 (keeping Binaryen 134.a), and
  record that toolchain in `manifest.json`. The CLI now prints its Git SHA in `--version`, and
  all 16 WASM digests change while their byte sizes stay the same.

## [0.2.4] - 2026-12-21

### Changed

- Update scala: v0.26.14 (c79c32802938) to v0.26.15 (2fa089df25c3).
- Update c-sharp: v0.24.0 (d4bbe18103c3) to v0.25.0 (3db5b2b504ca).

### Changed

- `manifest.json` records Binaryen as `wasm-opt version <number>`, without the release tag that
  Binaryen's macOS builds append in brackets, so macOS and Linux builds produce the same manifest.
- Optimize grammar WASMs with Binaryen 134.a. The bash, c-sharp, cpp, html, javascript, python,
  rust, and scala WASMs change; the other grammars build to the same bytes.

## [0.2.3] - 2026-12-04

### Changed

- Update scala: v0.26.13 (e8728b1c62ea) to v0.26.14 (c79c32802938).

## [0.2.2] - 2026-11-29

### Changed

- Update scala: v0.26.2 (b931fcc33839) to v0.26.13 (e8728b1c62ea).
- Update c-sharp: v0.23.5 (cac6d5fb595f) to v0.24.0 (d4bbe18103c3).

### Changed

- Rebuild all grammar WASMs with Tree-sitter 0.27.2, wasi-sdk 34, and Binaryen 133, and record
  that toolchain in `manifest.json`.
- Adopt the shared 2h2d Oxlint policy, including the blanket ban on non-const type assertions.
- Create the GitHub release from the exact staged archive before npm approval.

## [0.2.1] - 2026-08-13

### Added

- Add lifecycle-free Rust, C, C++, C#, Bash, Ruby, JSON, HTML, and CSS Tree-sitter WASMs.

### Fixed

- Submit the exact validated release archive through npm trusted staged publishing.

## [0.1.0] - 2026-08-12

### Added

- Add lifecycle-free JavaScript, TypeScript, TSX, Python, Go, Java, and Scala Tree-sitter WASMs.
- Add action-driven upstream observation, cooldown, validation, and publication.
