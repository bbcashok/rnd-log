# R&D log

A static site (Astro) for a running log of Blender, open-source, AI and MCP experiments.
Each entry is one Markdown file. The index, thread (tag) pages and related links build themselves.

## Add an entry

1. Add images to `src/assets/entries/<slug>/`.
2. Add `src/content/entries/<slug>.md` with this front matter, then write the body in Markdown:

```yaml
---
title: "Title of the experiment"
date: 2026-12-10
status: wip            # idea | wip | works | abandoned
summary: "One or two sentences for the index card."
tags: [blender, geometry-nodes]
tools: [Blender 5.2]
cover: ../../assets/entries/<slug>/hero.jpg
coverAlt: "What the image shows."
coverCaption: "Optional caption."
---
```

3. Commit and push to `main`. The site rebuilds and publishes by itself.

Body images: `![alt](../../assets/entries/<slug>/file.jpg)`, followed by a line `*caption*`.
Set `draft: true` to keep an entry unpublished.

## Run locally

```
npm install
npm run dev
```

## Publish on GitHub Pages (one-time setup)

1. In the repo, open Settings, then Pages, and set Source to **GitHub Actions**.
2. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and deploys.
3. The site will be at `https://bbcashok.github.io/rnd-log/`.

For a custom domain later, add it under Settings, Pages, then set `site` to the domain and `base` to `'/'`
in `astro.config.mjs`.

## Other settings

- Headline, intro, "now" line and contact email: `src/data/site.json`
- About page: `src/pages/about.astro`
- Styling: `src/styles/global.css`
