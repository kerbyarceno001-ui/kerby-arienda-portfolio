# Repository Guidelines

## Project Structure & Module Organization

This repository is a small React portfolio site bundled with Parcel. The entry
document is `index.html`; application startup is in `src/main.jsx`, and the
main page component is `src/App.jsx`. Component styles live in `src/App.css`
and global styles in `src/index.css`. Image and other imported assets belong in
`src/assets/`; static files served as-is belong in `public/`. Generated output
is written to `dist/` and should not be edited manually or committed.

## Build, Test, and Development Commands

Run these commands from the repository root:

- `npm install` installs the locked dependency set.
- `npm run dev` starts Parcel’s local development server with hot reload.
- `npm run build` creates the production bundle in `dist/`.
- `npm run lint` runs Oxlint across the project.

There is currently no automated test framework configured. For UI changes,
run the development server and check the affected sections at mobile and
desktop widths, then run the build and lint commands.

## Coding Style & Naming Conventions

Use two-space indentation, single-quoted JavaScript strings, and trailing
commas where the existing code uses them. Keep React components and hooks in
PascalCase, variables and functions in camelCase, and CSS classes in
kebab-case. Prefer semantic HTML, accessible labels, and small reusable
components or data-driven mappings when repeated UI appears. Keep content,
layout, and behavior changes focused in their relevant source files.

## Testing Guidelines

No unit or integration tests are present yet. Until tests are introduced,
validate changes with `npm run lint`, `npm run build`, and a manual browser
check using `npm run dev`. When adding tests, place them near the code under
test and use descriptive names for the behavior being verified.

## Commit & Pull Request Guidelines

Use short, imperative commit subjects such as `Improve mobile navigation` or
`Update portfolio content`. Keep each commit focused. Pull requests should
describe the user-visible change, mention validation commands run, link any
related issue, and include screenshots or a short recording for visual changes.

## Security & Configuration Tips

Do not commit secrets, local environment files, dependency directories, or
generated Parcel output. Keep external links and contact details intentional,
and review new third-party dependencies before adding them to `package.json`.
