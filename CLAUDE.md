# AI Meetup Joburg website

Astro site for aimeetup.joburg. All UI is React + TypeScript + MUI. Astro only handles routing, content and the HTML head.

## Structure

- `src/pages/*.astro`: thin route files. They load data from `src/lib`, map it to plain props, and render one view inside `BaseLayout`. No markup or styles in pages.
- `src/layouts/BaseLayout.astro`: `<html>`, `<head>`, meta tags and font imports only.
- `src/views/*View.tsx`: one React view per page, wrapped in `PageLayout` (header, nav, footer) and exported with `withTheme`.
- `src/components/*.tsx`: shared React components used by the views.
- `src/lib`: content loading and mapping to view props (`events.ts`), prop types (`types.ts`), link handling (`media.ts`), share buttons (`social.ts`), SEO and LLM output (`seo.ts`: JSON-LD, `llms.txt`), generated event share images (`shareImage.ts` renders `shareCard.tsx` with satori at 1200×630, 1080×1080 and 1080×1920). `shareCard.tsx` is satori markup, so it uses inline styles and is the one exception to the styling rules below.
- There is no global CSS. Base styles come from MUI `CssBaseline` and the theme.

## Code conventions

- No comments in the code. Use clear names instead.
- UI components live in `src/components` as React + TypeScript (`.tsx`) using MUI.
- Minimise custom styling. Reach for these first, in this order:
  1. Theme text styles via `<Typography variant="…">`: `display`, `h1`–`h4`, `lead`, `body1`, `body2`, `eyebrow`, `label`, `meta`. Never set font sizes, weights or text colours in components.
  2. MUI components and their props: `Container`, `Grid` (`size`), `Stack` (`spacing`, `direction`), `Card`, `List`/`ListItem` (`divider`), `Button`, `Link` (`variant`, `color`), `Divider`.
  3. Theme defaults (`components.Mui*` in `theme.tsx`) when a look should apply everywhere.
  4. Only then `styled()`, for layout MUI props can't express (alignment, grid areas, positioning) or one-off visuals.
- No `sx` props and no inline `style`. `styled()` components go in a co-located `<Component>.styles.ts` file.
- Promote a style once it's used in a second place: text styles become a theme variant, layout becomes a shared component or a primitive in `common.styles.ts`.
- `/design-system/` shows the theme and every shared component. Add new variants and components there.
- Use the shared theme in `src/components/theme.tsx` for colours, fonts and spacing (`theme.palette`, `theme.typography`, `theme.spacing`). Only views are wrapped with `withTheme` (it adds `ThemeProvider` and `CssBaseline`); shared components are plain.
- Shared layout primitives (`SectionHead`, `Prose`) live in `src/components/common.styles.ts`.
- When a styled MUI component needs `href` or another polymorphic prop, type it with `as typeof <MuiComponent>`.
- Pass plain, pre-formatted props from Astro into React components (dates as strings, images via `getImage()`), so components don't depend on Astro APIs.
- Views render to static HTML by default. Only hydrate a view when it contains interactive components (the event page uses `client:idle` for the recording player and slides viewer).

## Content

- Events, speakers and sponsors are Markdown files in `src/content/`, with the schema in `src/content.config.ts`.
- Event files are named `YYYY-MM-<full-title-slug>.md` (the whole title in lowercase kebab case, accents stripped), because the file name is the URL `/events/<file name>/`. The banner in `src/assets/events/` uses the same name. When a published event's file is renamed, add a 301 from the old URL in `public/_redirects`.
- Event cards and the event page show the generated share image (`/events/<id>/share.jpg`, the same one used for link previews), not the Meetup banner.
- The recording player shows the video's own preview frame (YouTube, or the frame Google Drive picks). When that frame is poor, set `recordingPoster:` to a still saved in `src/assets/events/<event-id>-recording.jpg`.
- Speaker photos go in `src/assets/speakers/` and are set with `photo:` in the speaker's file. They're used on the speakers page and in event share images; without one, initials are shown.
- Every event gets share images at `/events/<id>/share.jpg`, `share-square.jpg` and `share-story.jpg`, generated at build time. Nothing to do when adding an event: on the landscape image the title starts at `LANDSCAPE_TITLE_SIZE.max` and shrinks until it fits.
- Logos: the tight-cropped masters live in `src/assets/brand/`. `npm run brand` generates every file in `public/brand/` from them (SVG and PNG of each variant, padded with the clear space: x = the height of the A in the AI tile), plus the clear-space diagram and the media kit ZIP. Never edit `public/brand/` by hand: change a master, rerun it and commit the output. The site, share images and the `/media-kit/` page all use the padded files. To place one, size it with `paddedLogoBox` from `src/lib/brand.ts` so the artwork keeps its height and lines up with the layout. `public/favicon.svg` is separate and stays as it is.
- Recordings and slides are links (YouTube, Google Drive, Gamma or any web page). Don't commit video files.

## Workflow

- Work on a feature branch and open a pull request into `main`. Never push to `main`.
- Before opening or updating a PR, run `npm run check` and `npm run build`; both must pass.
- External links (anything starting with `http`) open in a new tab: spread `linkTarget(href)` from `src/lib/media.ts` onto the `Link`, `Button` or `<a>`. Markdown content gets this from the `externalLinksInNewTab` plugin in `astro.config.mjs`.
