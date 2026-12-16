# ai-meetup-joburg

Website for **AI Meetup Joburg**, a monthly meetup for people building with AI. It will live at [aimeetup.joburg](https://aimeetup.joburg).

Built with [Astro](https://astro.build) and React + TypeScript + [MUI](https://mui.com). Pages are static. RSVPs and accounts run in a Cloudflare Worker with a D1 database.

## Run it locally

```sh
npm install
cp .env.example .env && cp .dev.vars.example .dev.vars
npx wrangler d1 migrations apply ai-meetup-joburg --local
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
| `/events/<id>/` | Event detail: recording, slides and recap, with event facts on the side |
| `/speakers/` | Speakers and their talks |
| `/sponsors/` | Sponsors |
| `/about/` | About the meetup |
| `/contact/` | Contact form for sponsoring, speaking or anything else. `?topic=sponsor&offer=speaker` pre-fills it |
| `/account/` | Sign up, sign in and manage your account. Not in the sitemap |
| `/dashboard/` | Session feedback, for code owners only. Not in the menu or sitemap |
| `/demo/` | Localhost only: local RSVPs, Meetup counts, buttons to run the scheduled jobs, email previews |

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

Create `src/content/events/YYYY-MM-<full-title-slug>.md`, for example `2026-10-parallel-ai-coding-agents-build-fast-keep-control.md`. The file name becomes the URL, so use the whole title in lowercase kebab case. If you rename a published event, add a 301 from the old URL in `public/_redirects`.

```md
---
title: Building Production-Ready AI Agents
date: 2026-03-10T19:00:00+02:00
location: Online
videoUrl: https://meet.google.com/…  # optional, public video link shown on the page and in emails
summary: One line for cards and search results.
speakers: [simon-stewart]          # file names in src/content/speakers
sponsors: [cyberpro-consulting]    # optional, file names in src/content/sponsors
meetupUrl: https://www.meetup.com/johannesburg-build-automate-with-ai/events/313442544/
rsvp: site                         # site (default) = RSVP form on the event page, meetup = link to Meetup
attendees: 39                      # optional
banner: ../../assets/events/2026-03-building-production-ready-ai-agents.png   # optional
recording: https://www.youtube.com/watch?v=VIDEO_ID               # optional, see below
slides: /slides/2026-03-building-production-ready-ai-agents.pdf               # optional, see below
notes: https://docs.google.com/document/d/…                         # optional
code: https://github.com/…                                           # optional
draft: false                       # true = only visible in `npm run dev`
---

The description before the event, or the recap afterwards.
```

## RSVPs

Upcoming events with `rsvp: site` show an RSVP form. It posts to `/api/rsvp`, which checks [Turnstile](https://developers.cloudflare.com/turnstile/), stores the RSVP in the D1 table `rsvps` and emails a confirmation through [Resend](https://resend.com). The confirmation has Google Calendar and Apple/Outlook links and a `.ics` attachment; the event page has the same buttons, and every event has a calendar file at `/events/<id>/calendar.ics`.

The contact form posts to `/api/contact`. It checks Turnstile, stores the message in `contact_messages`, emails it to `ORGANISER_EMAILS` (replying goes straight to the sender) and sends the sender a copy. Every link that used to go to Meetup now goes here; only the footer still links to Meetup.

The "Going" number on an upcoming event is RSVPs on this site plus the last known count on Meetup.

Two scheduled jobs run in the Worker (`src/worker.ts`, crons in `wrangler.jsonc`, times in UTC):

| Cron | Job |
| --- | --- |
| `0 6 * * *` (08:00 SAST daily) | Reminder email to everyone who RSVPed for an event in the next 4 days, once per person. RSVPs made in the last 12 hours are skipped. |
| `0 4 * * 1` (06:00 SAST Mondays) | Reads the going count from each upcoming event's `meetupUrl` into the `meetup_counts` table. If Meetup can't be read, the last count stays and `ORGANISER_EMAILS` (comma-separated, in `wrangler.jsonc`) get an email. |

Try them locally on [`/demo/`](http://localhost:4321/demo/), or call the real handler with `curl "http://localhost:4321/cdn-cgi/handler/scheduled?cron=0+4+*+*+1"`. Without `RESEND_API_KEY`, emails are printed in the terminal instead of sent.

Production setup:

```sh
npx wrangler d1 migrations apply ai-meetup-joburg --remote
npx wrangler secret put TURNSTILE_SECRET_KEY
npx wrangler secret put RESEND_API_KEY
openssl rand -base64 32 | npx wrangler secret put BETTER_AUTH_SECRET
```

The Turnstile site key (`0x4AAAAAAGpejsrYakUEduJ8`, widget `ai-meetup-joburg`) is public and set in `src/lib/turnstile.ts`; `npm run dev` uses Cloudflare's test key instead. `TURNSTILE_SECRET_KEY` must be the secret of that same widget. Verify the sender domain in `RSVP_FROM_EMAIL` (in `wrangler.jsonc`) in Resend.

See who's coming:

```sh
npx wrangler d1 execute ai-meetup-joburg --remote --command "SELECT name, email, created_at FROM rsvps WHERE event_id = '2027-01-example-next-talk-title' ORDER BY created_at"
```

An event is "upcoming" when its date is in the future **at build time**. Rebuild the site after each meetup (or on a daily schedule) so it moves to Past events.

## Accounts

People sign up and sign in at `/account/` with a 6-digit code sent by email, or with GitHub or Google once those are set up. There are no passwords. An account has a name, an email address and a choice to hear about new meetups (off by default). RSVPs don't need an account, and existing RSVP emails aren't turned into accounts.

[Better Auth](https://better-auth.com) handles codes, sessions and rate limits. The server setup is in `src/lib/auth.ts`, served from `/api/auth/*`, with its tables in `migrations/0004_accounts.sql`. Sending a code needs a Turnstile check and is limited to 20 requests per 10 minutes per IP address, so people on the same Wi-Fi can all sign in. A code works for 10 minutes and 3 attempts. Every code is one email on the Resend plan.

Before the first deploy with accounts, apply the migration and set `BETTER_AUTH_SECRET` (see Production setup above). Changing that secret later signs everyone out.

Nothing sends announcement emails yet. To list the people who asked for them:

```sh
npx wrangler d1 execute ai-meetup-joburg --remote --command "SELECT name, email FROM user WHERE announcements = 1 AND emailVerified = 1"
```

### Comments and session feedback

Every event page ends with "What did you think?". It opens by itself when the session starts, so people can rate it during or right after the meetup, without a rebuild. The RSVP form hides at the same moment. Two cards let people choose what they want to do, and comments always show underneath, newest first. Once there are comments, a comment field is open above them:

- **Leave a comment:** public, with their name. One level of replies. People can edit and delete their own comments, and code owners can delete any comment. Comments by code owners show an "Organiser" label. Limited to 5 comments per 10 minutes per person.
- **Rate the session:** a rating from 1 to 5 stars, plus optional questions. One answer per person per event, which they can change later. Names and answers are only shown on `/dashboard/`. The average star rating appears on the event page once 3 people have rated (`MIN_PUBLIC_REVIEWS` in `src/lib/discussionOptions.ts`).

Both need an account. The text is kept in the browser tab while someone signs in. Deleting an account deletes that person's comments and feedback.

The tables are in `migrations/0005_comments_and_feedback.sql` and `migrations/0006_feedback_rating.sql`.

### Code owners

The dashboard checks on the server that the signed-in person is a code owner, in one of two ways:

- **GitHub:** their GitHub account ID is in `src/lib/codeOwners.ts`. Keep that list in step with `.github/CODEOWNERS`. IDs are used because GitHub usernames can change hands. Find one at `https://api.github.com/users/<username>`.
- **Email:** their address is in `CODE_OWNER_EMAILS` (comma-separated, in `wrangler.jsonc`). This also works before GitHub sign-in is set up.

### GitHub and Google sign-in

Each button appears only when both its client ID and secret are set, so either can be added on its own, at any time. Signing in with a provider uses the same account as an email code for the same verified address.

**GitHub**

1. Go to GitHub → Settings → Developer settings → OAuth Apps → New OAuth App.
2. Homepage URL: `https://aimeetup.joburg`. Authorization callback URL: `https://aimeetup.joburg/api/auth/callback/github`.
3. Register it, copy the client ID and generate a client secret.

**Google**

1. In the [Google Cloud Console](https://console.cloud.google.com/), create a project and fill in the OAuth consent screen: external users, only the `openid`, `email` and `profile` scopes.
2. Publish the consent screen. While it's in testing, only the test users you list can sign in.
3. Go to APIs & Services → Credentials → Create credentials → OAuth client ID → Web application.
4. Authorised redirect URI: `https://aimeetup.joburg/api/auth/callback/google`.
5. Copy the client ID and client secret.

Then save the values:

```sh
npx wrangler secret put GITHUB_CLIENT_ID
npx wrangler secret put GITHUB_CLIENT_SECRET
npx wrangler secret put GOOGLE_CLIENT_ID
npx wrangler secret put GOOGLE_CLIENT_SECRET
```

To try them locally, put test credentials in `.dev.vars` and use `http://localhost:4321/api/auth/callback/github` and `http://localhost:4321/api/auth/callback/google` as the callback URLs.

### Recordings

Set `recording:` to a YouTube or Google Drive link. Both play inside the page, behind a click-to-play placeholder, so nothing from YouTube or Google loads until someone presses play. The placeholder shows the video's thumbnail, which the build downloads and serves from the site itself as WebP. If a thumbnail can't be fetched (for example a Drive file that isn't shared publicly), the build prints a warning and the placeholder keeps the plain dotted background. Video files don't belong in git: GitHub refuses files over 100 MB, and large files make every clone slow.

### Slides

`slides:` takes either a local PDF or a link:

- **PDF:** save it as `public/slides/<event-id>.pdf` and set `slides: /slides/<event-id>.pdf`. Shown inline with a download link. Keep PDFs under ~20 MB.
- **Google Drive or Gamma link:** shown inline after a click.
- **Any other link:** shown as an "Open" link.

### Banners

Put the Meetup banner in `src/assets/events/` and point `banner:` at it. Astro converts it to WebP at build time. Events without a banner use the group banner, `src/assets/events/default.png`. Event cards and event pages show the generated share image (`/events/<id>/share.jpg`) instead.

The recording player shows the video's own preview frame. If Google Drive picks a poor frame, save a still as `src/assets/events/<event-id>-recording.jpg` and set `recordingPoster: ../../assets/events/<event-id>-recording.jpg`.

## Contributing

Fork the repo and open a pull request against `main`. Please don't push to `main` directly.
