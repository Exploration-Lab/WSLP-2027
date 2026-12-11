# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Static website for WSLP 2027 (3rd Workshop on Sign Language Processing), built with Astro 5 + Tailwind 4 + MDX. It was bootstrapped from the previous edition's repo (github.com/Exploration-Lab/WSLP-2026); earlier editions live at exploration-lab.github.io/WSLP (2025) and /WSLP-2026.

## Commands

```bash
npm install
npm run dev       # dev server at http://localhost:4321/WSLP-2027
npm run build     # static build into dist/
npm run preview   # serve the built dist/
```

There are no tests or linters. `npm run build` is the check: run it after changes.

Deployment: pushing to `main` triggers `.github/workflows/deploy.yml` (withastro/action → GitHub Pages).

## Architecture

- **`src/config/site_config.json.ts`** is the single source of truth for site-wide data: name, venue/date, nav items, hero buttons, social links, contact email, and the `program_events`, `invited_speakers`, `panelists`, `sponsors`, `organizers`, `faq_items` arrays. Pages import it as `@/config/site_config.json`. Most content updates happen here.
- **`src/pages/index.astro`** composes the homepage from components (Hero, Schedule, Faq, InvitedSpeakers, Sponsors, Organizers) plus MDX fragments (`intro.mdx`, `news.mdx`, `important_dates.mdx`, `previous_editions.mdx`). Components render a "stay tuned" placeholder or hide themselves when their config array is empty.
- **`call.astro` / `task.astro`** wrap `call_for_papers.mdx` / `shared_task.mdx` in `MainLayout`. MDX headings/links/lists get custom styling via `custom_style_components` exported from `src/layouts/MainLayout.astro`.
- Because the MDX fragments sit in `src/pages/`, Astro also emits them as standalone routes (e.g. `/news/`); that's expected.
- Nav anchors (`#news`, `#program`, `#organizers`) come from `src/components/mdx/Subtitle.astro`, which derives each `<h2>` id from its text. Renaming a section heading changes its anchor.

## Base path gotcha

The site is served under `/WSLP-2027` (`base` in `astro.config.mjs`). Asset paths and internal links are **hard-coded with the `/WSLP-2027/` prefix** (e.g. `image_path: "/WSLP-2027/foo.jpg"` for files in `public/`, nav hrefs, Navigation/Footer home links). Keep that prefix when adding assets or links, and update it everywhere if the repo or base is renamed.

## Content status

Host conference, location, dates, CFP/OpenReview link, shared tasks, speakers and program are still TBA placeholders. The Hero shows a fallback line while `main_conf` is `"TBA"`. Organizers are Ashutosh Modi, Sanjeet Singh, and Abhinav Joshi.
