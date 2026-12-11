---
name: new-event
description: Create an upcoming AI Meetup Joburg event from a meetup.com event URL. Imports the title, date, location, description and banner from Meetup, and creates or updates speaker profiles using LinkedIn. Use when the user wants to add, announce or import a new or future event, or add a new speaker.
---

# New event from Meetup

Creates `src/content/events/YYYY-MM-<title-slug>.md` for an upcoming event, plus any missing speaker files. The schema is in `src/content.config.ts`; read it first, because it is the source of truth for field names.

## Input

- A meetup.com event URL. If the user didn't give one, ask for it.
- Optional: speaker LinkedIn URLs, sponsor, whether to publish now or keep as a draft.

## 1. Read the Meetup event

1. Fetch the event page with WebFetch (or the `web-fetch` agent). Meetup pages include JSON-LD and `__NEXT_DATA__` with the structured event; prefer those over the visible text.
2. If the fetch is blocked or incomplete, open the page with the Playwright MCP browser (`browser_navigate`, then `browser_snapshot`).
3. Collect:
   - title
   - start date and time, with offset (Joburg is `+02:00`)
   - venue, or `Online`
   - description
   - speaker names, and any LinkedIn links in the description
   - featured image URL
   - RSVP count (`rsvps`) if shown

## 2. Check for duplicates

Search `src/content/events/` for the same `meetupUrl` or a similar title. If the event exists, update that file instead of creating a new one. Replace an `[Example]` placeholder for the same month if there is one.

## 3. Speakers

For each speaker, look for an existing file in `src/content/speakers/` (match on name, ignoring accents and case). Reuse its slug. For a new speaker, create `src/content/speakers/<firstname-lastname>.md`:

```md
---
name: Full Name
role: Job title
company: Company
linkedin: https://www.linkedin.com/in/handle/
website: https://example.com/
---

One or two sentences on their experience, in the third person, using their first name.
```

Leave out fields you can't confirm. Never guess a role or company.

### LinkedIn: Playwright first, then manual

LinkedIn blocks normal fetching, so:

1. **Try Playwright with the user's login.** Open the profile (or search `https://www.linkedin.com/search/results/people/?keywords=<name>`) with the Playwright MCP browser and take a snapshot.
   - If you land on a login page, authwall or checkpoint, tell the user: "Please log in to LinkedIn in the Playwright browser window, then tell me when you're done." Wait for them, then retry once.
   - Don't type credentials yourself, and don't try to bypass the login wall.
   - Read the name, headline, current role and company, About section and website. Confirm with the user if the search returned more than one likely person.
2. **Fall back to manual.** If Playwright isn't available, the user prefers not to log in, or the page still won't load, ask the user to paste the profile URL and the relevant text (headline, current role, About).

## 4. Banner

Download the Meetup featured image to `src/assets/events/<file-slug>.<ext>`, keeping the real extension (check with `file`). Reference it as `banner: ../../assets/events/<file-slug>.<ext>`. If there is no image, leave `banner` out; the site falls back to a default.

## 5. Write the event file

File name: `YYYY-MM-<title-slug>.md`, using the event month. The file name is the page URL (`/events/<file name>/`), so `<title-slug>` is the full event title in lowercase kebab case: strip accents, replace every run of other characters with one hyphen, and trim hyphens at the ends. For example, "Parallel AI Coding Agents: Build Fast, Keep Control" in October 2026 becomes `2026-10-parallel-ai-coding-agents-build-fast-keep-control.md`. Use the same name for the banner.

```md
---
title: 'Talk title'
date: 2027-01-19T19:00:00+02:00
location: Online
summary: 'Speaker Name on <topic>: <what attendees will learn>.'
speakers: [speaker-slug]
sponsors: [sponsor-slug]
meetupUrl: https://www.meetup.com/johannesburg-build-automate-with-ai/events/123/
banner: ../../assets/events/2027-01-talk-title.jpg
draft: true
---

Two or three short paragraphs describing the talk.
```

- Quote titles and summaries with single quotes when they contain `:`.
- `summary` is one sentence, under about 200 characters, used for cards and share previews.
- Leave out `sponsors`, `rsvps`, `recording` and `slides` unless they're known.
- Set `draft: true` unless the user says the event is announced. Drafts only show in `npm run dev`.

### Body

Rewrite the Meetup description; don't paste it. Keep it to two or three short paragraphs:

1. What the talk is about and why it matters now.
2. Who the speaker is, with their name in bold on first mention.
3. Who it's for, or what attendees will take away.

Use South African/British spelling, plain words and short sentences. No marketing hype ("revolutionary", "game-changing"), no emojis and no exclamation marks. Don't invent details that aren't in the sources. After the event, the `event-writeup` skill replaces this body with a write-up.

## 6. Check

Run `npm run check`, and `npm run build` if a banner was added. Then show the user the new files and anything you couldn't find (for example a missing role or banner).
