# ARTIS v0.1.0

**Status:** Draft (Request for Comments)  
**Version:** 0.1.0  
**Date:** 2026-12-16  
**Editor:** Vadim Martynenkov  
**License:** CC BY 4.0

ARTIS is the standard for describing **creative ideas**: film, design, music,
fiction, architecture, performance, and other works whose primary value is
aesthetic, emotional, or narrative.

The name is an acronym for five criteria: **A**esthetic, **R**esonance,
**T**ranscendence, **I**nnovative, **S**torytelling. The file structure is
defined in [spec/README.md](README.md). This document defines the ARTIS-specific
lens and the keys of the optional `selfAssessment`.

## The five criteria

| Criterion | Question to ask | What a strong answer looks like |
| --- | --- | --- |
| **Aesthetic** | Is it beautiful, distinctive, or sensorially appealing? | A clear visual, sonic, or material image; a recognisable style |
| **Resonance** | Does it create a strong emotional or intellectual response? | The audience feels something specific: recognition, tension, inspiration, nostalgia, delight |
| **Transcendence** | Does it go beyond the ordinary and leave a trace in culture? | A new way of seeing, a memorable world, or a form that outlives its genre |
| **Innovative** | Does it contain a non-obvious approach or a new technique? | A fresh structure, genre mix, medium, or method rather than a copy of a known pattern |
| **Storytelling** | Does it have a strong story, world, or character? | A clear dramatic question, a vivid world, or a character we want to follow |

These criteria are evaluation lenses. The v0.1 schema does not require an
author to score the idea. Scores are optional and self-reported.

## `selfAssessment`

```json
{
  "selfAssessment": {
    "aesthetic": 4,
    "resonance": 4,
    "transcendence": 3,
    "innovative": 4,
    "storytelling": 4
  }
}
```

Each value MUST be an integer from 1 to 5. Any subset of the five keys MAY be
present. Platforms SHOULD NOT treat a self-assessment as an objective rating.

## When to use ARTIS

Use ARTIS when the primary value of the idea is aesthetic, emotional, or
narrative: a film concept, a fashion collection, a music album, a novel, an
architectural concept, a performance, a game world.

If the primary value is practical or functional, use [PIBUS](pibus.md). A
hybrid profile is not defined in v0.1.0.

## Examples

- [Неправильный кофе](../examples/artis-wrong-coffee.json)
- [Meet Joe Black II](../examples/artis-meet-joe-black-2.json)

## What is not part of ARTIS

ARTIS describes the idea. It does not define how a work is produced, sold,
licensed, protected, moderated, or attributed beyond the optional `author`
metadata. Those concerns belong to a platform or to a separate extension.
