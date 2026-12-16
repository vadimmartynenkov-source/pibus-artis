# Examples

Each file in this directory is one idea, described in the open format and
validated against the v0.1.0 JSON Schema.

| File | Standard | Idea |
| --- | --- | --- |
| [`pibus-meet-new-year.json`](pibus-meet-new-year.json) | PIBUS | Meet New Year with other people instead of alone |
| [`pibus-smart-movie.json`](pibus-smart-movie.json) | PIBUS | A full-length film compressed to 30 minutes |
| [`pibus-interactive-road-signs.json`](pibus-interactive-road-signs.json) | PIBUS | Road signs that adapt to traffic and repairs |
| [`artis-wrong-coffee.json`](artis-wrong-coffee.json) | ARTIS | A coffee shop with deliberately misspelled, playful menu names |
| [`artis-meet-joe-black-2.json`](artis-meet-joe-black-2.json) | ARTIS | A genre-switching sequel to *Meet Joe Black* |

The examples are illustrative. They come from the author's working materials
and are published here to show what a structured idea looks like. Replace
them with your own ideas when you open a pull request.

## Add your example

1. Copy the closest existing file and edit it.
2. Keep the `standard` and `standardVersion` values unchanged.
3. Validate locally:

   ```bash
   node tools/validate.mjs examples/your-idea.json
   ```

4. Open a pull request.

Please do not submit confidential material, third-party text, or personal data
you do not want to publish. By submitting an example you agree that its text
is licensed under CC BY 4.0 and that you have the right to share it.
