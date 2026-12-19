# pattitudes.com

A personal blog built with [Astro](https://astro.build). The design is "Roots": posts sit in layers of soil. The newest post is in the leaf litter (O), and each new post pushes the older ones one layer deeper, through the topsoil (A), subsoil (B) and weathered rock (C), down to the bedrock (R).

## Getting started

You need Node.js 22.23.4 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:4321.

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Starts a local server that reloads on changes |
| `npm run build`   | Builds the finished site into `dist/`         |
| `npm run preview` | Serves the built `dist/` folder locally       |
| `npm run check`   | Checks types and Astro files for errors       |

## Writing a post

Add a Markdown file to `src/content/blog/`. Its file name becomes its address: `my-first-post.md` is published at `/posts/my-first-post/`.

```markdown
---
title: My first post
description: One line that appears under the title.
pubDate: 2027-01-05
draft: true # optional: shows in `npm run dev`, left out of the built site
---

The post itself, in Markdown.
```

The four posts that come with the site are samples. Replace or delete them.

## Making it yours

- **Name, description and email:** `src/consts.ts`. Until `EMAIL` is filled in, the footer shows a placeholder.
- **Home page greeting:** `src/pages/index.astro`.
- **Colours and text styles:** `src/styles/global.css`. The soil colours are in `src/lib/strata.ts`.
- **Domain:** `site` in `astro.config.mjs`. It is used for the sitemap, the RSS feed and canonical links.

The Nunito font is bundled with the site through `@fontsource-variable/nunito`, so pages load no fonts from Google's servers.

## Project layout

```text
src/
  components/   Header, footer, post rows, sprout and roots drawings
  content/blog/ Your posts, in Markdown
  layouts/      The page frame shared by every page
  lib/          Post sorting, date formatting and soil layers
  pages/        Home, /posts/, each post, RSS feed and 404
  styles/       Global styles, including the styles of post text
```
