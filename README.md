# PIBUS & ARTIS

**Open standards for describing ideas.**

[![Status](https://img.shields.io/badge/status-draft%20v0.1.0-orange)](#status)
[![Spec license](https://img.shields.io/badge/spec-CC%20BY%204.0-green)](LICENSES.md)
[![Code license](https://img.shields.io/badge/code-MIT-blue)](LICENSE)

PIBUS & ARTIS is a small, open format for writing an idea down so that another human, a community, or a machine can understand it, compare it, search it, validate it, and discuss it.

Think of it as an *OpenAPI for ideas*: a shared description layer, not a marketplace and not a patent system.

The non-normative principles behind the format — including why rough and strange ideas deserve a place in it — are in [PHILOSOPHY.md](PHILOSOPHY.md).

> Русская версия: [README.ru.md](README.ru.md)

**Website:** <https://vadimmartynenkov-source.github.io/pibus-artis-site/> (English by default; [Russian page](https://vadimmartynenkov-source.github.io/pibus-artis-site/ru.html))

## Two standards, one format

| Standard | For | Five lenses |
| --- | --- | --- |
| **PIBUS** | Applied ideas: products, services, technologies, business models, process improvements | **P**ractical · **I**nnovative · **B**rief · **U**nderstandable · **S**pecific |
| **ARTIS** | Creative ideas: film, design, music, fiction, architecture, performance | **A**esthetic · **R**esonance · **T**ranscendence · **I**nnovative · **S**torytelling |

In one line: **PIBUS describes what an idea does; ARTIS describes what it evokes.**

Both standards use the same core fields:

| Field | Required | What it answers |
| --- | --- | --- |
| `title` | yes | What is the idea, in one line? |
| `teaser` | yes | Why should anyone care enough to open it? |
| `tags` | yes | How can people find it? |
| `origin` | yes | How and why did the idea appear? |
| `why` | yes | What value does it create, and for whom? |

The five PIBUS / ARTIS criteria are *evaluation lenses*, not extra mandatory fields. An author may optionally add a `selfAssessment` with a score from 1 to 5 for each criterion.

## What it is not

The v0.1 standard describes **the idea as text**. It deliberately does not define:

- payments, escrow, auctions, or revenue sharing;
- reputation, Karma, moderation, or community rules;
- ownership transfer, patents, or proof of authorship;
- tokens, NFTs, blockchain, DAO, or biometric verification;
- AI detection or AI-generation rules.

Those are platform-level concerns. A platform may attach its own data under the optional `extensions` object, using namespaced keys (for example `io.cogitomind.humanMade`).

The license covers the **specification text and example descriptions**, not the ideas themselves. Publicly describing an idea can affect its patentability — see [LICENSES.md](LICENSES.md) and [docs/faq.md](docs/faq.md).

## Quick start

Node.js 18+ is the only requirement for the bundled validator. There are no dependencies to install.

```bash
# validate every example
node tools/validate.mjs

# validate one file
node tools/validate.mjs path/to/your-idea.json
```

1. Pick a standard: PIBUS for applied ideas, ARTIS for creative ideas.
2. Copy a file from [`examples/`](examples/) and edit it.
3. Validate it against the JSON Schema.
4. Share it by opening a pull request to [`examples/`](examples/) or by implementing the format on your own platform.

A step-by-step walkthrough is in [docs/quickstart.md](docs/quickstart.md).

Read the full field reference in [spec/README.md](spec/README.md), then the criterion definitions in [spec/pibus.md](spec/pibus.md) and [spec/artis.md](spec/artis.md).

## Minimal example

```json
{
  "standard": "pibus",
  "standardVersion": "0.1.0",
  "title": "Интерактивные дорожные знаки",
  "teaser": "Дорожные знаки, которые меняют режим в зависимости от потока машин и ремонтных работ.",
  "tags": ["город", "транспорт", "умный город"],
  "origin": "Я стоял на перекрёстке, где после ремонта перекрыли улицу: новые знаки уже висели, а старые были завешаны.",
  "why": "Снижает пробки и аварийность: знаки показывают актуальную схему в реальном времени.",
  "language": "ru"
}
```

The canonical file format is UTF-8 JSON. YAML 1.2 is allowed as a representation, but examples and the bundled tooling use JSON.

## Repository map

```text
spec/       specifications and JSON Schemas
examples/   ready-to-validate idea cards
tools/      zero-dependency validator
docs/       quick start, FAQ, implementation notes
PHILOSOPHY.md  the author's non-normative principles
DECISIONS.md scope decisions and deliberately rejected directions
```

## Status

**v0.1.0 — Draft / Request for Comments**, published 2026-12-16.

This is an intentionally small first version. The goal is to learn from real use before adding features. See [ROADMAP.md](ROADMAP.md), [GOVERNANCE.md](GOVERNANCE.md), and the [changelog](CHANGELOG.md).

Scope choices and deliberately deferred features are recorded in [DECISIONS.md](DECISIONS.md).

## Contribute

Examples, translations, validator implementations, and well-argued specification changes are all welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md); before proposing a field or profile, check [DECISIONS.md](DECISIONS.md). Be respectful: see [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## License

- Specification, schemas, documentation, and example texts: **CC BY 4.0**.
- Validator and repository tooling: **MIT**.
- The PIBUS, ARTIS, and CogitoMind names and logos are not licensed for implied endorsement.

Details: [LICENSES.md](LICENSES.md).

Created by Vadim Martynenkov. CogitoMind is the reference implementation in development.
