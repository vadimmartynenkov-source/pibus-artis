# Quick start

This guide takes you from a blank page to a validated idea card in five
minutes.

> Русская версия: [quickstart.ru.md](quickstart.ru.md)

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

| Field | What to write | Good habit |
| --- | --- | --- |
| `title` | The essence of the idea in one line | Write a concrete claim, not a slogan |
| `teaser` | One or two sentences that make someone want to read more | Name the problem and the promise |
| `tags` | 3–7 keywords for search | Use lowercase, avoid duplicates |
| `origin` | The context and trigger: how did the idea appear? | A specific situation beats a general statement |
| `why` | What value it creates and for whom | Say who benefits and what changes |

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
- A title like "a revolution in everything" instead of a specific idea.
- Tags that describe the format ("idea", "pibus") rather than the topic.
- Putting platform-specific fields at the top level. Use `extensions`.

## Next steps

- Read the [field reference](../spec/README.md).
- Read the [PIBUS](../spec/pibus.md) and [ARTIS](../spec/artis.md) criteria.
- See the [FAQ](faq.md) for common questions.
