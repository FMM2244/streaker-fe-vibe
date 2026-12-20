# Streaker frontend

A React and Vite frontend for Streaker, using the supplied color palettes and
the existing DM Sans and DM Serif Display fonts.

## Run locally

```sh
npm install
npm run dev
```

Open the URL printed by Vite. Run `npm run lint` to check the source and
`npm run build` to create a production bundle in `dist/`. No automated test
script is configured.

## Routes

| Path | Page |
| --- | --- |
| `/` | Redirects to `/dashboard` |
| `/dashboard` | Overview |
| `/habits` | Habits |
| `/planner` | Planner |
| `/progress` | Progress |
| `/settings` | Settings |
| Other paths | Not found |

Vite serves the application for direct route requests in development and
preview. Production hosting must also rewrite unknown paths to `index.html`
so that React Router can handle direct navigation and refreshes.

The desktop sidebar preference is stored in localStorage; it remains usable
for the current session if browser storage is unavailable.

## Backend dependencies

No backend implementation, API contract, database schema or authentication
mechanism exists in this repository. The neighboring `streaker-be` repository
available during implementation contains only a README and license. No API
endpoints have been invented or integrated. Until the relevant services are
provided, habit management, task planning, progress history, and account
settings show unavailable states rather than fabricated records.

Authentication, habit creation and completion, persistent tracking, streak
calculations, analytics, and Google integrations require verified backend
endpoints and their schemas. Authentication and protected routes were not
present in the existing frontend.

## Design reference

The supplied Figma Make link returned HTTP 403 during implementation and no
exported screens or design documentation were found. The existing typography
and the colors from `1.png` and `2.png` were preserved, but the screens could
not be compared with the Figma reference.
