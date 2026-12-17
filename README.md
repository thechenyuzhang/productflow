# ProductFlow · From interview notes to development tasks

A product team needs a way to connect what customers said with what engineers are asked to build. ProductFlow organizes customer material, research, insights, proposals and tasks within one [project workspace](client/src/pages/ProjectWorkspace.tsx).

## Explore the example without an account

Start with [the sample interviews](client/src/lib/exampleData.ts). In the first transcript a product manager reports spending almost 45 minutes getting started. That gives a team a specific observation to investigate. It does not say how often other customers encounter the same problem.

A reviewer might propose a shorter onboarding flow and break the proposal into a three-hour interface change and a test task whose scope is still unknown. [The task view](client/src/pages/tabs/TasksTab.tsx) filters by status and category. Its estimate and Markdown export should both say `3h (1 unestimated)` for that pair. An explicit estimate of zero counts as a known estimate. The hours are planning inputs, not observed labor.

## Check the calculation locally

The project pins pnpm in [package.json](package.json). Use a recent Node.js release and the pinned pnpm version.

```sh
pnpm install --frozen-lockfile
pnpm test server/taskSummary.test.ts
pnpm check
```

The focused test exercises [the estimate helper](shared/taskSummary.ts) without starting the web server, connecting to a database or invoking a model. The type check covers the wider project.

## Running the full workspace

- [The React client](client/src/App.tsx) routes users to projects, a project workspace, pricing or billing. [Express](server/_core/index.ts) serves Vite during development and exposes [tRPC procedures](server/routers.ts).
- [The schema](drizzle/schema.ts) targets MySQL. Review `DATABASE_URL` and migrations in a disposable environment before any database changes. `pnpm db:push` generates and applies migrations.
- Check [server configuration](server/_core/env.ts) and [the login redirect](client/src/const.ts) for OAuth, app ID and session settings. `pnpm dev` starts the development server once services are configured. The default port is 3000, with a fallback to an available port.

File storage, model requests and Stripe billing require independent configuration and may incur charges. Keep credentials on the server. Use fictional interview material while validating the workflow, and check generated insights against the source before making decisions.
