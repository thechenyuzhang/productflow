# ProductFlow · How much work is still unknown?

One product manager in the [example interviews](client/src/lib/exampleData.ts) describes spending almost 45 minutes getting started. What should a product team do with that observation? ProductFlow connects the source material, a proposed change and the work needed to evaluate it in [one workspace](client/src/pages/ProjectWorkspace.tsx).

![An example three-hour change and a test with no estimate remain two different kinds of work.](docs/project-overview.png)

## An estimate that survives export

Try a proposed onboarding revision in [the task view](client/src/pages/tabs/TasksTab.tsx). These planning values are illustrative.

| Selected tasks | Summary |
| --- | --- |
| Interface revision, 3 hours | `3h` |
| Revision and an unestimated test | `3h (1 unestimated)` |
| Revision and a test explicitly set to zero | `3h` |

The [summary helper](shared/taskSummary.ts) keeps the distinction visible after filtering and export. The original interview suggests a problem worth studying. One participant cannot tell us how prevalent it is, and the time estimate says nothing about whether a redesign will help.

<details>
<summary>Reproduce the estimate and run the full workspace</summary>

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

</details>
