# Quick start

This guide takes you from a blank page to a validated idea card in five
minutes.

> Русская версия: [quickstart.ru.md](quickstart.ru.md)

## Before you publish

A public idea card is a public disclosure. It may affect the novelty of a
later patent application. The format does not protect the idea itself, prove
authorship, or grant exclusive rights; `author` and `license` are
declarations, not legal protection. If you intend to patent or commercialize
an idea, talk to an intellectual-property professional before publishing. The
license covers the description text, not the idea. See the FAQ sections
“Does this protect my idea or prove authorship?” and “Public disclosure and
patents”.

## 1. Choose a standard

- **PIBUS** — the idea does something useful: a product, service, technology,
  business model, or process improvement.
- **ARTIS** — the idea is primarily aesthetic, emotional, or narrative: a film,
  design, music, fiction, architecture, performance.

If both seem to fit, ask what the main value is. If it is a functional result,
use PIBUS. If it is a feeling or a story, use ARTIS. A hybrid profile is not
defined in v0.1.0.

## 2. Copy an example

Open [`examples/`](../examples/) and copy the closest file. For example:

```bash
cp examples/pibus-smart-movie.json my-idea.json
```

On Windows, you can also download the file and edit it in any text editor.
Make sure the file is saved as **UTF-8**.

## 3. Fill the five core fields

The field names are shared by both standards. The habits in this table fit
PIBUS; for ARTIS, see the next subsection.

| Field | What to write | Good habit |
| --- | --- | --- |
| `title` | The essence of the idea in one line | Write a concrete claim, not a slogan |
| `teaser` | One or two sentences that make someone want to read more | Name the problem and the promise |
| `tags` | 3–7 keywords for search | Use lowercase, avoid duplicates |
| `origin` | The context and trigger: how did the idea appear? | A specific situation beats a general statement |
| `why` | What value it creates and for whom | Say who benefits and what changes |

### ARTIS: how to fill the same fields

The same five fields describe a creative idea. The criteria are still lenses,
not extra required fields. For an ARTIS card:

| Field | What to write for a creative idea |
| --- | --- |
| `title` | The name or image of the work or concept. It may be evocative; it does not have to explain itself. |
| `teaser` | A logline or hook: a promise of a story, image, or emotion that makes the reader ask “what happens next?” |
| `tags` | Genre, mood, format, theme, and short references that help the right reader find it. |
| `origin` | The personal experience, cultural code, image, or event the idea grew from. It does not have to be autobiographical. |
| `why` | What it evokes and might leave behind: emotion, a shift in perception, cultural trace, audience, and possible formats. |

Keep the required fields from the example unchanged:

```json
{
  "standard": "pibus",
  "standardVersion": "0.1.0"
}
```

## 4. Add optional metadata (if useful)

- `language` — for example `"ru"` or `"en"`.
- `author` — `name` is required if you include the object.
- `license` — permissions for the text of the description, not the idea.
- `selfAssessment` — your own scores (1–5) for the five criteria.
- `extensions` — platform-specific data with namespaced keys.

## 5. Validate

With Node.js 18+ installed:

```bash
node tools/validate.mjs my-idea.json
```

You should see:

```text
PASS  my-idea.json

1 passed, 0 failed, 1 total
```

If validation fails, the path in the error points to the field. For example,
`$.title: must contain at least 3 characters` means the title is too short.

No Node.js? Any JSON Schema 2020-12 validator can check the file against
`spec/pibus.schema.json` or `spec/artis.schema.json`.

## 6. Share it

- **Add to the repository:** open a pull request with the file in
  [`examples/`](../examples/).
- **Publish on your own platform:** implement the schema and the field rules
  from [`spec/README.md`](../spec/README.md).
- **Share the file directly:** it is self-contained JSON.

## Common mistakes

- Writing a full business plan inside `why`. A card is a starting point for a
  conversation, not a substitute for a plan.
- Using PIBUS for a purely aesthetic work or ARTIS for a functional product.
- Applying the PIBUS habits to an ARTIS card: a creative title may be an image,
  and a teaser may be a logline rather than a problem statement.
- A title like "a revolution in everything" instead of a specific idea.
- Tags that describe the format ("idea", "pibus") rather than the topic.
- Putting platform-specific fields at the top level. Use `extensions`.

## Next steps

- Read the [field reference](../spec/README.md).
- Read the [PIBUS](../spec/pibus.md) and [ARTIS](../spec/artis.md) criteria.
- Check the [decision log](../DECISIONS.md) for scope choices and deferred features.
- See the [FAQ](faq.md) for common questions.
