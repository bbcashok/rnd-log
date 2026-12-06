# R&D log: instructions for Claude

This is Ashok Bala Bhaskara Chandran's R&D log (Astro static site). It is a living notebook, not a sales page:
do not add "hire me", pricing or calls to action. Contact is only the optional email in `src/data/site.json`.

## Adding an entry (the main job)

The owner sends notes (text) and images. For each new entry:

1. Create `src/content/entries/<slug>.md` (lowercase, hyphens). Front matter:
   ```yaml
   ---
   title: "..."
   date: YYYY-MM-DD
   status: works   # idea | wip | works | abandoned
   summary: "One or two sentences, used on the index card and under the title."
   tags: [lowercase, hyphenated]   # reuse existing tags where they fit
   tools: [Blender 5.2, ...]
   cover: ../../assets/entries/<slug>/<hero-image>.jpg
   coverAlt: "Describe the image."
   coverCaption: "Optional one-line caption."
   ---
   ```
2. Put images in `src/assets/entries/<slug>/` and reference them in the body with relative paths:
   `![alt text](../../assets/entries/<slug>/file.jpg)` then a caption line as `*italic text*`.
3. Write the body from the owner's notes. Keep their facts and wording; use `##` headings, lists and tables.
   Do not invent numbers, results or claims that are not in the notes or images.
   If a number comes from a screenshot, say so in the text only if it matters.
4. Run `npm run build` to check it compiles, then commit and push to `main`. The index, tag pages and
   "related" links update automatically from tags. Nothing else needs editing.

To update an existing entry, edit its file and set `updated: YYYY-MM-DD` in the front matter.
Mark dead ends honestly with `status: abandoned`.

## Other things the owner may ask for

- "Now" line on the index and the headline/intro: `src/data/site.json`.
- About page: `src/pages/about.astro`.
- Colors and spacing: `src/styles/global.css`.
- Logo: `src/components/Logo.astro` and `public/favicon.svg`.
- If the site moves to a custom domain or the root of a host, set `site` and `base: '/'` in `astro.config.mjs`.
