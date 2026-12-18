# Contributing

Thank you for considering a contribution. This project is small on purpose:
clear examples and well-argued changes are more valuable than volume.

By participating, you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

Before proposing a new field, profile, or platform feature, check
[DECISIONS.md](DECISIONS.md) and [ROADMAP.md](ROADMAP.md). The decision log
records what is intentionally outside v0.1.0 and what evidence would justify
revisiting it.

## Ways to contribute

- **Add an example.** The easiest and most useful contribution. Copy a file
  from [`examples/`](examples/) and describe a real idea.
- **Improve documentation.** Fix a typo, clarify a field, translate a page.
- **Implement the format.** A validator, editor, form generator, or platform
  integration. Add it to [`docs/implementations.md`](docs/implementations.md).
- **Propose a specification change.** Open an issue first; see
  [GOVERNANCE.md](GOVERNANCE.md).

## Add an example

1. Copy the closest example file and edit it.
2. Keep `standard` and `standardVersion` unchanged.
3. Validate it:

   ```bash
   node tools/validate.mjs examples/your-idea.json
   ```

4. Open a pull request. In the description, say who wrote the idea and whether
   it is your own.

Examples must not contain confidential material, personal data you do not want
to publish, or text you do not have the right to share.

## Propose a specification change

Specification changes have a higher bar than examples and fixes.

1. Open an issue using the **Spec change proposal** template. Refer to the
   relevant entry in [DECISIONS.md](DECISIONS.md) if the proposal changes a
   recorded decision.
2. Describe the problem, a concrete use case, and the proposed change.
3. State the compatibility impact: does this break existing files?
4. Wait for comments. Small, non-breaking changes may be merged quickly;
   breaking changes need a public comment period (see
   [GOVERNANCE.md](GOVERNANCE.md)).
5. If the proposal is accepted, open a pull request that updates all affected
   parts: specification text, JSON Schema, examples, changelog, and migration
   notes if needed.

The best proposals start with a real problem you ran into, not with a new
field you would like to have.

## Style guide

- JSON files: UTF-8 without BOM, two-space indentation, LF line endings, one
  idea per file.
- Markdown: short paragraphs, descriptive headings, relative links where
  possible.
- Field names stay in English. Idea content can be in any language.
- Keep `extensions` values namespaced, for example
  `io.cogitomind.humanMade`.

## Pull requests

Keep a pull request focused on one change. Describe what changed and why.
Complete the checklist in the pull request template. The maintainer reviews
the pull request; additional reviewers may be invited for specification
changes.

## Licensing of contributions

By submitting a contribution, you confirm that you have the right to share it
and agree that it is licensed under the same license as the part of the
repository it is intended for: MIT for tooling, CC BY 4.0 for specifications,
documentation, and example texts. You keep the copyright in your
contribution. See [LICENSES.md](LICENSES.md).

## Language

English is the working language of the repository, but issues and pull
requests in Russian are welcome too.
