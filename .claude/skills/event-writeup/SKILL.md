---
name: event-writeup
description: Write the post-event write-up for an AI Meetup Joburg event from the recording transcript, slides and notes, and add the recording, slides and RSVP count to the event file. Use when the user wants to write up, recap or summarise a past event.
---

# Event write-up

Turns a past event's file in `src/content/events/` into a full write-up. Check field names against `src/content.config.ts`.

## Input

Find the event file from what the user says (title, month or Meetup URL). Then gather what you need, and ask the user for anything missing:

- **Transcript.** This is the best source. Look in Google Drive for a Google Meet transcript or Gemini notes doc from the event date (search the title, speaker name and date). Otherwise ask the user to paste the transcript or point to a file.
- **Recording link**: YouTube, Google Drive or another URL. Don't commit video files.
- **Slides link**: Google Drive, Gamma or any web page. If you can read the slides, use them to get names, numbers and structure right.
- **RSVP count** from the Meetup event page (fetch `meetupUrl`).
- **Sponsor**, if any, and what they gave (for example prizes).
- The user's own notes, attendee questions and anything to leave out.

If there is no transcript or notes, stop and ask. Never write a recap from the Meetup description alone.

## Speakers

Check that every speaker has a file in `src/content/speakers/` with a role and company. If one is missing, gather the details as the `new-event` skill does: try LinkedIn in the Playwright browser with the user logged in first, then ask the user to paste the details.

## Frontmatter

Add or update `recording`, `slides`, `rsvps` and `sponsors`. Set `draft: false`. Rewrite `summary` as one sentence, under about 200 characters, in this form:

```
summary: 'Simon Stewart on the 2027 SDLC: specs in the repo, parallel agents, adversarial and mutation testing, and why human taste matters more than ever.'
```

## Body structure

Replace the pre-event body. Aim for 400 to 550 words. Use `src/content/events/2026-11-what-your-software-development-life-cycle-may-look-like-in-2027-thanks-to-ai.md` and `2026-10-parallel-ai-coding-agents-build-fast-keep-control.md` as the reference for tone and length.

1. **Hook.** One bold sentence or two that sum up the talk's main idea:
   `**Writing code by hand is becoming the exception. Designing what to build is now the real work.**`
2. **Intro paragraph.** Start with the month: "In November, **Speaker Name** of **Company** ...". Say who they are, any credentials that matter for this talk, and what they covered.
3. **Three to five `###` sections**, one per main idea, with short, specific headings ("One worktree per agent", not "Key insights"). Mix paragraphs and bullet lists. In lists, start each item with a **bold phrase** and a full stop or colon, then the detail.
4. **Discussion** (optional). A section on attendee questions or debate, if there was a good one. Don't name attendees; "an attendee joining from Nairobi" is fine.
5. **`### Practical takeaways`**: four or five action-oriented bullets the reader can do this week.
6. **`### Thanks to our sponsor`** (only if there was one), linking the sponsor's website in bold.
7. **`### What's next?`** (optional). One or two sentences on the next event, only if known.

## Style

- South African/British spelling (organise, optimise, programme).
- Plain words, short sentences, active voice. Write for developers who missed the session.
- Be specific: real tools, numbers, examples and short quotes from the transcript. Keep the speaker's claims attributed to them ("Simon argued that ...").
- Don't invent facts, numbers or quotes. If the transcript is unclear, leave it out or ask.
- No hype words ("revolutionary", "game-changing", "dive into", "unlock"), no emojis, no exclamation marks, no em dashes.
- Product names as the vendor writes them (Claude Code, GitHub Actions, Amazon Bedrock AgentCore).

## Check

Run `npm run check`. Show the user the hook, the summary and the section headings, and list any facts you weren't sure of so they can confirm them.
