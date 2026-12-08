# AI Meetup Joburg website

Astro site for aimeet.joburg. Pages and layouts are Astro; reusable UI components are React + TypeScript + MUI.

## Code conventions

- No comments in the code. Use clear names instead.
- UI components live in `src/components` as React + TypeScript (`.tsx`) using MUI.
- No custom styling inside components: no `sx` props and no inline `style`. Put all styling in MUI `styled()` components in a co-located `<Component>.styles.ts` file, and use those in the component.
- Use the shared theme in `src/components/theme.tsx` for colours, fonts and spacing (`theme.palette`, `theme.typography`, `theme.spacing`). Export components wrapped with `withTheme`, because each Astro island renders separately and needs its own `ThemeProvider`.
- When a styled MUI component needs `href` or another polymorphic prop, type it with `as typeof <MuiComponent>`.
- Pass plain, pre-formatted props from Astro into React components (dates as strings, images via `getImage()`), so components don't depend on Astro APIs.
- Only hydrate components that are interactive (`client:visible`). Everything else renders to static HTML.

## Content

- Events, speakers and sponsors are Markdown files in `src/content/`, with the schema in `src/content.config.ts`.
- Recordings and slides are links (YouTube, Google Drive, Gamma or any web page). Don't commit video files.

## Workflow

- Work on a feature branch and open a pull request into `main`. Never push to `main`.
- Before opening or updating a PR, run `npm run check` and `npm run build`; both must pass.
