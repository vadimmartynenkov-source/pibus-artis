# PIBUS v0.1.0

**Status:** Draft (Request for Comments)  
**Version:** 0.1.0  
**Date:** 2026-12-16  
**Editor:** Vadim Martynenkov  
**License:** CC BY 4.0

PIBUS is the standard for describing **applied ideas**: products, services,
technologies, business models, and process improvements.

The name is an acronym for five criteria: **P**ractical, **I**nnovative,
**B**rief, **U**nderstandable, **S**pecific. The file structure is defined in
[spec/README.md](README.md). This document defines the PIBUS-specific lens and
the keys of the optional `selfAssessment`.

## The five criteria

| Criterion | Question to ask | What a strong answer looks like |
| --- | --- | --- |
| **Practical** | Does it solve a real problem and create usable value? | A concrete use case, a clear beneficiary, and a believable path to use |
| **Innovative** | Does it improve something or create something new? | A meaningful difference from existing solutions, not a cosmetic variation |
| **Brief** | Can it be understood without a long document? | The title and teaser communicate the core in a few lines |
| **Understandable** | Is it written in clear, plain language? | A non-specialist can follow it; jargon is explained |
| **Specific** | Is it focused on a defined problem or domain? | A clear scope and audience; not a promise to fix everything |

These criteria are evaluation lenses. The v0.1 schema does not require an
author to score the idea. Scores are optional and self-reported.

## `selfAssessment`

```json
{
  "selfAssessment": {
    "practical": 4,
    "innovative": 3,
    "brief": 5,
    "understandable": 5,
    "specific": 4
  }
}
```

Each value MUST be an integer from 1 to 5. Any subset of the five keys MAY be
present. Platforms SHOULD NOT treat a self-assessment as an objective rating.

## When to use PIBUS

Use PIBUS when the primary value of the idea is functional: it does something
useful, solves a problem, or improves a process.

If the primary value is aesthetic, emotional, or narrative, use
[ARTIS](artis.md). A hybrid profile is not defined in v0.1.0.

## Examples

- [Встретить Новый год не в одиночестве](../examples/pibus-meet-new-year.json)
- [Кино за 30 минут](../examples/pibus-smart-movie.json)
- [Интерактивные дорожные знаки](../examples/pibus-interactive-road-signs.json)

## What is not part of PIBUS

PIBUS describes the idea. It does not define how an idea is sold, protected,
moderated, rated by a community, or used to train AI models. Those concerns
belong to a platform or to a separate extension.
