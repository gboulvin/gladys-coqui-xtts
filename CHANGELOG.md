# Changelog

All notable changes to this integration are documented in this file. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project
uses [semantic versioning](https://semver.org/).

Describe each change under `## [Unreleased]` as you make it. The Release
workflow moves that section under the version it ships, and the section becomes
the notes of the version's GitHub Release.

## [Unreleased]

## [1.1.1] - 2026-12-24

### Security

- Runtime dependency `ws` updated to 8.23.4 (GHSA-37g9-w4hg-h9qr: memory exhaustion through unbounded automatic pong replies).

## [1.1.0] - 2026-12-16

### Added

- First version of the Coqui XTTS integration: local text-to-speech provider (`type: "tts"`) with voice cloning, backed by your own XTTS server (xtts-api-server compatible), with a "Test the XTTS server" action.
- Descriptions, settings and documentation in English, French, German and Spanish.

### Removed

- The template's demo devices, weather provider, scene triggers/actions and widgets (a TTS provider has no use for them).

[Unreleased]: https://github.com/gboulvin/gladys-coqui-xtts/compare/v1.1.1...HEAD
[1.1.1]: https://github.com/gboulvin/gladys-coqui-xtts/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/gboulvin/gladys-coqui-xtts/releases/tag/v1.1.0
