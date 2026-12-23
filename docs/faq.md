# FAQ

## Is PIBUS & ARTIS a platform or a marketplace?

No. It is a description format. A platform can use it for a feed, a
marketplace, a research dataset, or an internal innovation portal. This
repository contains no payments, accounts, or trading logic.

## Why not just write a normal text description?

You still write normal text — inside structured fields. The structure makes
ideas easier to compare, search, validate, translate, and process with
software. It also forces the author to state the context (`origin`) and the
value (`why`) explicitly.

## What if my idea seems foolish or unfinished?

Write it down anyway. An idea's value is not fixed by its first draft: it can
become clearer through development, feedback, and attempts to realise it. The
format has no minimum-quality threshold, and `selfAssessment` is optional. If
an idea still does not speak to you after you have explored it, choose another
or invent your own. See [Philosophy of ideas](../PHILOSOPHY.md).

## Do I have to write in English?

No. Idea content can be in any language; use the `language` field. Field names
(`title`, `teaser`, …) are English for machine interoperability.

## Can I sell an idea with this format?

The format does not define selling. A platform may add payments, auctions, or
licensing around it. The standard deliberately stays out of those questions,
so it can be used by different platforms.

## Does this protect my idea or prove authorship?

No. A file can be edited and copied. The `author` field is self-declared
metadata, not proof. Hashing or timestamping may be added by a platform as an
extension. If protection matters to you, talk to an intellectual-property
professional before publishing.

## Public disclosure and patents

Publishing a description can affect the novelty of a later patent application.
Do not publish an idea you intend to patent before filing an application or
getting professional advice.

## Why is there no blockchain, token, NFT, Karma, or DAO?

The v0.1.0 goal is a clear, minimal description format. Those mechanisms add
complexity and legal questions that are outside the description layer. A
platform may add them, and the optional `extensions` object exists for that.

## Can an idea use both PIBUS and ARTIS?

Not in v0.1.0. Pick the standard that matches the dominant value. A hybrid
profile may be considered later if real use shows the need. In the meantime,
you can create two files or record additional context in `extensions`.

## How does Innovation differ from Transcendence?

Innovation asks what is new or non-obvious in method, form, genre, or
technique relative to the closest analogues — “how is it made?”
Transcendence asks what might change in how people see, feel, or remember —
“what could it leave behind?” They are independent: a new technique may leave
little cultural trace, and a familiar form may still change how people see
something. Transcendence is not a religious or mystical claim. An assessment
of it is a hypothesis about potential, not a guarantee.

## Must I search for similar works?

It is useful due diligence, but the standard does not require a search for
similar works and cannot certify originality or non-infringement. If it helps,
record the nearest analogues in `extensions` or in a separate worksheet.

## What about images, video, audio, or code?

v0.1.0 describes text. Media files are not part of the core format. A platform
or an extension may reference them, but portability is not guaranteed.

## Can I use this format for an AI dataset?

Yes, the format itself is not restricted. The rights to each description are
controlled by its author and the `license` field, and by the terms of the
platform where it was published. The examples in this repository are CC BY
4.0. A dataset builder must comply with the applicable licenses.

## Can I build my own platform or tool?

Yes. The specification is CC BY 4.0; the validator is MIT. Attribution is
required for the specification. The names PIBUS, ARTIS, and CogitoMind must
not be used to imply endorsement.

## How do I propose a change?

Open an issue describing the problem, the proposal, and the compatibility
impact. See [GOVERNANCE.md](../GOVERNANCE.md) and
[CONTRIBUTING.md](../CONTRIBUTING.md). Small clarifications and examples can
go straight to a pull request.

## What is CogitoMind?

CogitoMind is the reference implementation being developed by the author. It
is not required to use the standard. The standard is intended to be useful to
anyone, including platforms that are not CogitoMind.

## Is “human-made” part of the standard?

Not in v0.1.0. Authorship provenance, AI-use disclosure, and verification are
platform-level questions. A platform can store them under `extensions`, for
example `io.cogitomind.humanMade`.
