# ai-meetup-joburg

Website for **AI Meetup Joburg**, a monthly meetup for people building with AI. It will live at [aimeetup.joburg](https://aimeetup.joburg).

Built with [Astro](https://astro.build) and React + TypeScript + [MUI](https://mui.com). Static output, no database.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321, drafts included
npm run build    # production build in dist/
npm run check    # type-check content and pages
```

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Next event, other upcoming events, latest past events |
| `/events/` | All upcoming events |
| `/past/` | All past events |
| `/events/<id>/` | Event detail: recording, slides and write-up, with event facts on the side |
| `/speakers/` | Speakers and their talks |
| `/sponsors/` | Sponsors |
| `/about/` | About the meetup |

## Structure

All UI is React + TypeScript + MUI; Astro handles routing, content and the HTML head.

- `src/pages`: thin Astro route files that load content and render one view
- `src/views`: one React view per page (`HomeView`, `EventView`, …)
- `src/components`: shared React components, each with its styles in a `.styles.ts` file using MUI `styled()`
- `src/components/theme.tsx`: the MUI theme (colours, fonts, base styles)
- `src/lib`: content loading and mapping to view props

The theme's colours, text styles and every shared component are shown at [`/design-system/`](http://localhost:4321/design-system/) (not linked in the menu, hidden from search engines).

See `CLAUDE.md` for the code conventions.

## Content

Everything lives in `src/content/`, one Markdown file per item. The schema is in `src/content.config.ts`.

### Add an event

Create `src/content/events/YYYY-MM-short-name.md`. The file name becomes the URL.

```md
---
title: Building Production-Ready AI Agents
date: 2026-03-10T19:00:00+02:00
location: Online
summary: One line for cards and search results.
speakers: [simon-stewart]          # file names in src/content/speakers
sponsors: [cyberpro-consulting]    # optional, file names in src/content/sponsors
meetupUrl: https://www.meetup.com/johannesburg-build-automate-with-ai/events/313442544/
attendees: 39                      # optional
banner: ../../assets/events/2026-03-production-ready-ai-agents.png   # optional
recording: https://www.youtube.com/watch?v=VIDEO_ID               # optional, see below
slides: /slides/2026-03-production-ready-ai-agents.pdf               # optional, see below
notes: https://docs.google.com/document/d/…                         # optional
code: https://github.com/…                                           # optional
draft: false                       # true = only visible in `npm run dev`
---

The description before the event, or the write-up afterwards.
```

An event is "upcoming" when its date is in the future **at build time**. Rebuild the site after each meetup (or on a daily schedule) so it moves to Past events.

### Recordings

Set `recording:` to a YouTube or Google Drive link. Both play inside the page, behind a click-to-play placeholder, so nothing from YouTube or Google loads until someone presses play. The placeholder shows the video's thumbnail, which the build downloads and serves from the site itself as WebP. If a thumbnail can't be fetched (for example a Drive file that isn't shared publicly), the build prints a warning and the placeholder keeps the plain dotted background. Video files don't belong in git: GitHub refuses files over 100 MB, and large files make every clone slow.

### Slides

`slides:` takes either a local PDF or a link:

- **PDF:** save it as `public/slides/<event-id>.pdf` and set `slides: /slides/<event-id>.pdf`. Shown inline with a download link. Keep PDFs under ~20 MB.
- **Google Drive or Gamma link:** shown inline after a click.
- **Any other link:** shown as an "Open" link.

### Banners

Put the Meetup banner in `src/assets/events/` and point `banner:` at it. Astro converts it to WebP at build time. Events without a banner use the group banner, `src/assets/events/default.png`.

## Contributing

Fork the repo and open a pull request against `main`. Please don't push to `main` directly.
