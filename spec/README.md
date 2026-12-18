# PIBUS & ARTIS v0.1.0 — common specification

**Status:** Draft (Request for Comments)  
**Version:** 0.1.0  
**Date:** 2026-12-16  
**Editor:** Vadim Martynenkov  
**License:** CC BY 4.0

## 1. Scope

This specification defines a minimal, machine-readable description of an idea.
It answers one question: **what must be written down so that an idea can be
understood, compared, searched, validated, and discussed by people and
machines?**

PIBUS describes applied ideas. ARTIS describes creative ideas. Both use the
same core fields; they differ in their evaluation lenses and optional
self-assessment keys.

## 2. Normative language

The key words **MUST**, **MUST NOT**, **SHOULD**, **SHOULD NOT**, and **MAY**
are to be interpreted as described in RFC 2119.

## 3. Relationship between the standards

- An idea file MUST declare exactly one standard: `pibus` or `artis`.
- PIBUS is for ideas whose primary value is functional or practical.
- ARTIS is for ideas whose primary value is aesthetic, narrative, or emotional.
- A hybrid PIBUS+ARTIS profile is **not defined** in v0.1.0. It may be added
  in a later version. Use `extensions` if you need to record additional
  context in the meantime.

In one line: **PIBUS describes what an idea does; ARTIS describes what it
evokes.** The criteria behind those two lenses are evaluation questions, not
additional fields of the file.

## 4. Canonical structure

A file contains exactly one idea. The canonical representation is a UTF-8
JSON object following [JSON Schema 2020-12](https://json-schema.org/draft/2020-12/).
YAML 1.2 MAY be used as an alternative serialization, but must produce the
same object.

### 4.1 Core fields

| Field | Required | Type | Constraints | Meaning |
| --- | --- | --- | --- | --- |
| `standard` | yes | string | `"pibus"` or `"artis"` | Which standard describes the idea |
| `standardVersion` | yes | string | `"0.1.0"` | Version of the standard used |
| `title` | yes | string | 3–120 characters | The essence of the idea, in one line |
| `teaser` | yes | string | 10–280 characters | A short hook that explains why the idea matters |
| `tags` | yes | array of strings | 1–10 unique tags, 1–32 characters each | Search and discovery keywords |
| `origin` | yes | string | 10–1500 characters | How and why the idea appeared (context, trigger) |
| `why` | yes | string | 10–1500 characters | What value it creates and for whom |

`title`, `teaser`, `origin`, and `why` are written in the language declared
in `language` (or in the author's language if `language` is omitted).

### 4.2 Optional fields

| Field | Type | Constraints | Meaning |
| --- | --- | --- | --- |
| `language` | string | BCP 47-like tag, e.g. `"ru"`, `"en"`, `"pt-BR"` | Language of the description |
| `author` | object | see 4.3 | Attribution metadata |
| `license` | string | enum, see 4.4 | How the description may be reused |
| `selfAssessment` | object | scores 1–5; keys are standard-specific | The author's own view of the five criteria |
| `extensions` | object | free-form; keys SHOULD be namespaced | Platform-specific metadata |
| `id` | string | UUID | Stable identifier assigned by an author or platform |

### 4.3 `author`

```json
{
  "name": "Vadim Martynenkov",
  "handle": "cogitomind",
  "url": "https://example.org/profile"
}
```

- `name` is required when `author` is present.
- `handle` and `url` are optional.
- Platforms MAY store the real user identity themselves and omit `author` from
  the public file.

### 4.4 `license`

The `license` field describes permissions for the **text of the description**,
not ownership of the idea or invention. Allowed values:

| Value | Meaning |
| --- | --- |
| `unspecified` | No permission is granted beyond viewing. This is the default when the field is omitted. |
| `all-rights-reserved` | The author reserves all rights in the description. |
| `CC0-1.0` | The author dedicates the description to the public domain. |
| `CC-BY-4.0` | Reuse is allowed with attribution. |
| `CC-BY-SA-4.0` | Reuse is allowed with attribution and share-alike. |
| `CC-BY-NC-4.0` | Reuse is allowed with attribution for non-commercial use. |

The standard grants no patent, trademark, or other rights in the idea itself.

### 4.5 `extensions`

`extensions` is the only place for fields not defined by this specification.
Keys SHOULD be namespaced with a domain or reverse-DNS identifier that the
platform controls, for example:

```json
{
  "extensions": {
    "io.cogitomind.humanMade": true,
    "io.cogitomind.aiAssisted": false,
    "org.example.karma": 120
  }
}
```

The standard does not interpret extension values. Unknown top-level fields
outside `extensions` are not allowed in a conforming v0.1.0 file.

### 4.6 `selfAssessment`

`selfAssessment` is optional and author-reported. Each value is an integer
from 1 to 5. The keys are defined by the chosen standard:

- PIBUS: `practical`, `innovative`, `brief`, `understandable`, `specific`.
- ARTIS: `aesthetic`, `resonance`, `transcendence`, `innovative`, `storytelling`.

Self-assessment is not an objective verdict. A platform MAY show community or
curator scores separately.

## 5. Validation

- PIBUS files MUST validate against
  [`spec/pibus.schema.json`](pibus.schema.json).
- ARTIS files MUST validate against
  [`spec/artis.schema.json`](artis.schema.json).
- The repository includes a zero-dependency validator:

```bash
node tools/validate.mjs path/to/idea.json
```

Any JSON Schema 2020-12 validator may be used instead.
The bundled validator supports JSON input only; convert YAML to JSON before
validating it locally.

## 6. Versioning

- The standard uses Semantic Versioning.
- `standardVersion` MUST match the version of the schema used to validate the
  file.
- While the standard is in the `0.x` series, minor versions MAY contain
  breaking changes. Every breaking change MUST be documented in the
  [changelog](../CHANGELOG.md) with migration notes.
- Starting with `1.0.0`, breaking changes require a major version.
- Adding optional fields is a minor change. Clarifications are patch changes.

## 7. Non-goals for v0.1.0

Payments, escrow, auctions, reputation, moderation, ownership transfer,
patents, tokens, NFTs, blockchain, DAO, biometric verification, AI detection,
and AI-generation policy are outside this specification.

## 8. Public disclosure

This format describes ideas publicly when they are shared or published.
Public disclosure may affect the novelty of a later patent application.
Authors and platforms are responsible for informing users about this.
