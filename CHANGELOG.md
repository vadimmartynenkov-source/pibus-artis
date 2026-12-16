# Changelog

All notable changes to the PIBUS & ARTIS specifications and repository
tooling are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and the standard uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

Nothing yet.

## [0.1.0] — 2026-12-16

### Added

- Initial PIBUS and ARTIS specifications (common structure, scope, versioning).
- JSON Schemas for both standards under JSON Schema 2020-12.
- Five example idea cards: three PIBUS, two ARTIS.
- A zero-dependency Node.js validator (`tools/validate.mjs`).
- A GitHub Actions workflow that validates every example on push and pull
  request.
- English and Russian README and quick start.
- Contribution guide, governance, code of conduct, roadmap, and licensing
  notices.

### Notes

- This is a **Draft / Request for Comments** release. The public comment
  period is open from 2026-12-16.
- The standard deliberately excludes payments, reputation, moderation,
  ownership transfer, tokens, and blockchain. Those belong to platforms or
  future extension profiles.
