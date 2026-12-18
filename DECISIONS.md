# Decision log

This is a project decision log, not a specification. The normative rules live
in [`spec/README.md`](spec/README.md) and the JSON Schemas. This file records
the scope choices behind v0.1.0 and the directions we deliberately left out,
so that every new proposal can start from the same context.

**Last reviewed:** 2026-12-18

## How to use this log

- Read it before proposing a new field, profile, or platform feature.
- A decision stays accepted until it is superseded. Do not delete old entries:
  mark them as superseded and link the replacement.
- To change a decision, open an issue using the *Spec change proposal*
  template and explain the new evidence. See [`GOVERNANCE.md`](GOVERNANCE.md).
- If a decision says “not in v0.1.0”, it can still be built by a platform on
  top of the format or proposed for a later version.

## D-001 — The repository defines a description format, not a platform

**Status:** accepted in v0.1.0.

PIBUS and ARTIS describe an idea as text. They are not a marketplace, escrow
service, patent system, or social network. A platform may implement the format
and add its own services around it.

**Revisit when:** a separate platform has real users and needs a shared data
contract; platform concerns still belong outside the specification.

## D-002 — One standard per file; no hybrid profile in v0.1.0

**Status:** accepted in v0.1.0.

Every file declares exactly one `standard`: `pibus` or `artis`. Choose the
standard that matches the idea's primary value. An idea can feel both useful
and expressive; that does not by itself create a third format. Additional
context may be recorded in `extensions`.

**Revisit when:** real authors repeatedly report that neither single-standard
card represents their idea, and a proposed profile is simple, optional, and
does not duplicate the five core fields.

## D-003 — Seven required fields are the core

**Status:** accepted in v0.1.0.

The required fields are `standard`, `standardVersion`, `title`, `teaser`,
`tags`, `origin`, and `why`. Longer worksheets, checklists, and domain-specific
questions are guidance; they are not extra mandatory fields in the card.

**Revisit when:** real examples show a recurring information need that cannot
be expressed in the existing fields or a namespaced extension.

## D-004 — Criteria are lenses; self-assessment is optional

**Status:** accepted in v0.1.0.

The five PIBUS and five ARTIS criteria are lenses for reading and discussing an
idea, not extra fields. An author may include a partial `selfAssessment` using
integers from 1 to 5. The standard defines no community score, ranking,
threshold, or minimum number of votes, and a platform should not present a
self-assessment as an objective verdict.

**Revisit when:** a future platform has validated a separate assessment model
with real users. Such a model remains platform data, not a mandatory part of
the description.

## D-005 — Platform mechanisms stay outside v0.1

**Status:** accepted in v0.1.0; not planned for v0.1.

Payments, escrow, auctions, revenue sharing, Karma or reputation, moderation,
ownership transfer, tokens, NFTs, blockchain, DAO, biometric verification,
AI detection, AI-generation policy, and B2B data licensing are platform
concerns. They may be built on top of the format, but the standard does not
define or endorse them.

**Revisit when:** there is a separate, validated product need and a concrete
proposal that does not make the description format depend on one platform.

## D-006 — A public card is not proof of authorship or a legal shield

**Status:** accepted in v0.1.0.

`author` and `license` are declarations. The license covers the description
text, not the idea itself. A hash, timestamp, signature, or repository history
can record that a file existed, but does not by itself prove authorship,
novelty, ownership, or non-infringement. Publicly describing an idea may
affect the novelty of a later patent application. Authors who intend to patent
or commercialize an idea should consult an intellectual-property professional
before publishing.

**Revisit when:** jurisdiction-specific legal advice changes the wording. The
repository does not provide legal advice.

## D-007 — No “proof of humanity” and no AI detection

**Status:** accepted in v0.1.0.

Authorship provenance and AI-use disclosure may be recorded by a platform as
optional, namespaced data in `extensions` (for example
`io.cogitomind.aiAssisted`). The standard does not require biometric checks,
“human scores”, AI detectors, or a judgment about whether an idea is
“human-made”.

**Revisit when:** a platform can offer a transparent, consent-based mechanism
without turning a declaration into an unverifiable claim or a barrier to
participation.

## D-008 — Standard first; platform and monetization later

**Status:** project direction as of 2026-12-18 (not a normative rule).

The immediate goal is a useful open standard that authors can try and
criticize. A platform, paid pilots, community scoring, Karma, Bounty Hub, or
data licensing are not prerequisites for v0.1.0 and are not part of this
release. They can be considered after real examples, feedback, and users show
which problem is worth solving.

**Revisit when:** there are real examples and active users, or the repository
reaches the v1.0 stability gate in [`ROADMAP.md`](ROADMAP.md), or real users
independently ask for a specific paid service.

## D-009 — Evidence before expansion

**Status:** project direction as of 2026-12-18.

New profiles, optional fields, tooling, and examples should be based on real
use, not on a wish to make the format look complete. More examples from
different domains are welcome, but examples must not turn unverified market
claims or scores into implied standards.

**Revisit when:** the v0.1.x feedback cycle produces concrete examples,
issues, and co-maintainers; see [`ROADMAP.md`](ROADMAP.md).

## Rejected or deferred by this log

The following were considered during early project discussions and are **not**
part of v0.1.0: a token or internal convertible currency, NFT ownership
certificates, DAO governance, a paid idea marketplace, automated AI scoring,
and a “Proof of Humanity” score. See the decision entries above for the
reasoning. They are not roadmap commitments.
