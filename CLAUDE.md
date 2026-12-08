# AI Meetup Joburg website

Astro site for aimeet.joburg. All UI is React + TypeScript + MUI. Astro only handles routing, content and the HTML head.

## Structure

- `src/pages/*.astro`: thin route files. They load data from `src/lib`, map it to plain props, and render one view inside `BaseLayout`. No markup or styles in pages.
- `src/layouts/BaseLayout.astro`: `<html>`, `<head>`, meta tags and font imports only.
- `src/views/*View.tsx`: one React view per page, wrapped in `PageLayout` (header, nav, footer) and exported with `withTheme`.
- `src/components/*.tsx`: shared React components used by the views.
- `src/lib`: content loading and mapping to view props (`events.ts`), prop types (`types.ts`), link handling (`media.ts`).
- There is no global CSS. Base styles come from MUI `CssBaseline` and the theme.

## Code conventions

- No comments in the code. Use clear names instead.
- UI components live in `src/components` as React + TypeScript (`.tsx`) using MUI.
- No custom styling inside components: no `sx` props and no inline `style`. Put all styling in MUI `styled()` components in a co-located `<Component>.styles.ts` file, and use those in the component.
- Use the shared theme in `src/components/theme.tsx` for colours, fonts and spacing (`theme.palette`, `theme.typography`, `theme.spacing`). Only views are wrapped with `withTheme` (it adds `ThemeProvider` and `CssBaseline`); shared components are plain.
- Shared layout primitives (`Container`, `CardGrid`, `Prose`, …) live in `src/components/common.styles.ts`.
- When a styled MUI component needs `href` or another polymorphic prop, type it with `as typeof <MuiComponent>`.
- Pass plain, pre-formatted props from Astro into React components (dates as strings, images via `getImage()`), so components don't depend on Astro APIs.
- Views render to static HTML by default. Only hydrate a view when it contains interactive components (the event page uses `client:idle` for the recording player and slides viewer).

## Content

- Events, speakers and sponsors are Markdown files in `src/content/`, with the schema in `src/content.config.ts`.
- Recordings and slides are links (YouTube, Google Drive, Gamma or any web page). Don't commit video files.

## Workflow

- Work on a feature branch and open a pull request into `main`. Never push to `main`.
- Before opening or updating a PR, run `npm run check` and `npm run build`; both must pass.
