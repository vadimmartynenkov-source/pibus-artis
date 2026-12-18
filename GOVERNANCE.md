# Governance

## Current stage

PIBUS & ARTIS is at **v0.1.0 (Draft)**. During the 0.x series the project is
led by its founding maintainer, with public discussion and a bias toward
small, reversible changes.

## Roles

- **Maintainer.** Reviews and merges changes, cuts releases, keeps the
  specification coherent. Current maintainer: Vadim Martynenkov.
- **Contributors.** Anyone who submits an example, fix, translation, issue, or
  implementation.
- **Advisory group.** Not formed yet. The goal is to add 2–3 external advisers
  during the v0.1 feedback period. Advisers are consulted on breaking changes
  and the path to v1.0.

## How decisions are made

1. **Lazy consensus.** Most changes are discussed in an issue or pull request
   and merged if there are no unresolved objections.
2. **Specification changes.** A proposal is made in an issue using the
   *Spec change proposal* template. Non-breaking changes are open for comment
   for at least 7 days; breaking changes for at least 14 days.
3. **Final call.** During the 0.x series the maintainer makes the final call
   if consensus is not reached. The reason for the decision is recorded in the
   issue.
4. **Transparency.** Every release has a changelog entry. Breaking changes
   include migration notes.

Scope decisions are summarized in [DECISIONS.md](DECISIONS.md). It is a
non-normative record; changing a decision follows the same issue and comment
process as a specification change.

## Becoming a maintainer

There is no fixed quota. A contributor may be invited after a track record of
useful, constructive contributions and good judgment in discussions. The
goal is to have at least two active maintainers before v1.0, so the standard
does not depend on one person.

## Versioning and releases

- The standard follows Semantic Versioning.
- A release includes updated specifications, schemas, examples, and a
  changelog entry.
- In the 0.x series, minor versions may include breaking changes; they must be
  clearly documented.
- The bundled validator and any future tooling are versioned together with the
  specification it validates.

## Changes to this document

Governance changes are proposed like specification changes and require
roughly the same public comment period.

## Conflict of interest

Maintainers should disclose when a proposal materially benefits a product
they operate. This does not disqualify a proposal, but it should be visible in
the discussion.

## Trademark

The names PIBUS, ARTIS, and CogitoMind and their logos are not licensed for
use in a way that implies endorsement or official status. See
[LICENSES.md](LICENSES.md).
