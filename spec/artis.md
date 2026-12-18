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
lens and the keys of the optional `selfAssessment`. In one line: PIBUS
describes what an idea does; ARTIS describes what it evokes.

## The five criteria

| Criterion | Question to ask | What a strong answer looks like |
| --- | --- | --- |
| **Aesthetic** | Is it beautiful, distinctive, or sensorially appealing? | A clear visual, sonic, or material image; a recognisable style |
| **Resonance** | Does it create a strong emotional or intellectual response? | The audience feels something specific: recognition, tension, inspiration, nostalgia, delight |
| **Transcendence** | Could it shift how people see or feel about a theme and leave a trace beyond the work itself? | A change in perception or meaning that could outlive the work: a lasting image, idea, or cultural reference |
| **Innovative** | What is new or non-obvious relative to the closest analogues — in method, form, genre, theme, or medium? | A method, structure, genre mix, or technique that is clearly different from the nearest existing works |
| **Storytelling** | Does it have a strong story, world, or character? | A clear dramatic question, a vivid world, or a character we want to follow |

**Innovation and Transcendence ask different questions.** Innovation is about
method and form relative to the closest analogues: “How is it made?”
Transcendence is about meaning and cultural afterlife: “What could it leave
behind?” They are independent: a new technique may leave little cultural trace,
and a familiar form may still change how people see something. Transcendence
here does not mean religious or mystical significance. An assessment of it is
a hypothesis about potential, not a prediction or a guarantee.

These criteria are evaluation lenses. The card fields say what to write; the
criteria say what to notice. The v0.1 schema does not require an author to
score the idea. Scores are optional and self-reported.

## Filling the shared fields

The field names are shared with PIBUS; the criteria are not additional fields.
For a creative idea, the same five fields can be written as:

- `title` — the name or image of the work or concept. It may be evocative; it
  does not have to explain itself.
- `teaser` — a logline or hook: a promise of a story, image, or emotion that
  makes the reader want to know what happens next.
- `tags` — genre, mood, format, theme, and short references that help the
  right reader find the idea.
- `origin` — the personal experience, cultural code, image, or event the idea
  grew from. It does not have to be autobiographical.
- `why` — what the idea evokes and what it might leave behind: emotion, a
  shift in perception, cultural trace, audience, and possible formats.

This is writing guidance, not an additional set of required fields.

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
