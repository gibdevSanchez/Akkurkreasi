# Akkur — Codebase Guide

This document describes how the Akkur codebase is set up, how to run it, and the conventions to follow when developing it.

## Stack

| Layer | Technology | Version |
|---|---|---|
| Language (server) | PHP | 8.5 |
| Framework | Laravel | 13.x |
| Server ↔ client bridge | Inertia (`inertiajs/inertia-laravel`, `@inertiajs/react`, `@inertiajs/vite`) | v3 |
| UI | React | 19 |
| Language (client) | TypeScript | 7 |
| Styling | Tailwind CSS | v4 (via `@tailwindcss/vite`) |
| Components | shadcn (`base-nova` style, built on `@base-ui/react`) + `lucide-react` icons | — |
| Build tool | Vite+ (`vp`, aliased as `vite`) | 1.8 |
| Typed routes | Laravel Wayfinder | 0.1 |
| Testing | Pest | 5 |
| Static analysis | Larastan (PHPStan) | 3 |
| PHP formatting | Pint | 1 |
| Database (local) | SQLite (`database/database.sqlite`) | — |

Rendering is a client-side SPA (single-page app) through Inertia, with **server-side rendering (SSR) enabled**.

## Setup history

### 1. Create project (no starter kit)
    laravel new akkur-kreasi
Installer choices: starter kit **None**, testing **Pest**, Boost **Yes**,
database **SQLite**, run npm install **Yes**.
Boost install ran during this step: features guidelines + skills + mcp,
agent: Claude Code.

Note: `laravel new --react` installs the React STARTER KIT (Fortify,
passkeys, auth pages). Do not use it for this project.

The skeleton already shipped with Inertia wiring, Wayfinder, Vite+,
Tailwind v4 and lint/format config. No auth routes or packages.

### 2. Inertia server-side
    composer require inertiajs/inertia-laravel
    php artisan inertia:middleware

### 3. React + Inertia client + TypeScript
    npm install react react-dom @vitejs/plugin-react @inertiajs/react @inertiajs/vite
    npm install -D typescript @types/react @types/react-dom @types/node

### 4. Refresh Boost so it detects Inertia/React
    php artisan boost:update --discover

### 5. Manual config (done via Claude Code, existing files kept)
- `vite.config.ts`: added alias `@` -> `resources/js`. Plugins (laravel
  with refresh, inertia, react, tailwind) and `.claude` watch-ignore
  were already present.
- `resources/js/app.tsx`: imports `../css/app.css`, calls
  `createInertiaApp()` with no arguments (v3 plugin handles page
  resolution and SSR).
- `resources/views/app.blade.php`: `lang="id"`, `@viteReactRefresh`,
  `@vite`, `@inertiaHead`, `@inertia`. Kept favicons and `@fonts`.
- `tsconfig.json`: added `"types": ["vite/client"]`. `@/*` path alias,
  bundler resolution, react-jsx, strict were already set.
- `bootstrap/app.php`: `HandleInertiaRequests` already registered.
- `routes/web.php`: `/` -> `Inertia::render('home')`.
- `resources/js/pages/home.tsx`: test page.
- Deleted `resources/js/pages/welcome.tsx` (unused).

### 6. SSR
- `.env`: `INERTIA_SSR=true`
- `config/inertia.php`: SSR was hard-coded `true`; changed to
  `(bool) env('INERTIA_SSR', false)` so the env var actually works.
- `package.json` build script: `"vp build && vp build --ssr"`
  (this project uses Vite+ `vp`, not `vite`).
- SSR bundle output: `bootstrap/ssr/`.

### 7. shadcn
Initial `npx shadcn@latest init` failed: it detected pnpm because the
skeleton shipped a `pnpm-workspace.yaml`. Fix:
    del pnpm-workspace.yaml
    npx shadcn@latest init
Choices: component library **Base UI**, preset **Nova**.
(VERIFY: init completed and `resources/js/lib/utils.ts` exists.)

## Running

Development (two terminals):
    npm run dev
    php artisan serve
(VERIFY: confirm `dev` script name in package.json.)

In dev, SSR is served by the Vite plugin; no separate SSR server needed.

Production:
    npm run build
    php artisan inertia:start-ssr

## Verifying SSR
SSR silently falls back to client rendering if it fails, so the page
loading in the browser is NOT proof. Check the raw HTML:
- View Page Source, or `curl http://127.0.0.1:8000`
- Expected: `<div data-server-rendered="true" id="app">` with real
  content inside, not an empty root div.

## Rules for this repo
- npm only. Do not add pnpm or yarn lockfiles.
- Inertia v3 conventions only; ignore v1/v2 tutorials.
- Pages live in `resources/js/pages/`.
- shadcn uses Base UI, not Radix. Older examples online may not match.
- Claude Code: restart `claude` in the project folder so the
  `laravel-boost` MCP server loads (`claude mcp list` to confirm).

## Open items
- Confirm the official contact email with Mas Jef
  (kreasiindonesia@akkurkreasi.com vs akkur.kreasi@gmail.com).
- Request the original logo (SVG) from the client; the site only has
  a repeatedly-cropped PNG.
- Asset gathering from akkurkreasi.com: are finished in C:\GibranIOT\1PKL\akkurkreasi\docs\Assettt.

## Directory Layout

```
app/
  Http/Middleware/HandleInertiaRequests.php   # root view + shared props
  Models/User.php
  Providers/AppServiceProvider.php            # app-wide defaults (CarbonImmutable, password rules, etc.)
bootstrap/
  app.php                                     # middleware registration
  ssr/                                        # SSR bundle (generated by build, git-ignored)
config/inertia.php                            # SSR toggle, page paths
resources/
  css/app.css                                 # Tailwind + shadcn theme tokens
  views/app.blade.php                         # the single root HTML template
  js/
    app.tsx                                   # client + SSR entry point
    pages/                                    # Inertia page components (one file per page)
    components/ui/                            # shadcn components
    lib/utils.ts                              # `cn()` class-name helper
    types/                                    # shared TS types (shared page props, auth, vite env)
    actions/  routes/  wayfinder/             # Wayfinder output (generated, git-ignored)
routes/web.php                                # web routes
tests/Feature, tests/Unit                     # Pest tests
docs/                                         # project documentation
```

## How a Request Is Rendered

1. A route in `routes/web.php` returns `Inertia::render('home', [...props])`.
2. `HandleInertiaRequests` adds shared props (`name`, `auth.user`) and selects `resources/views/app.blade.php`.
3. With SSR on, Laravel asks the SSR renderer for the page's HTML and puts it in `@inertia`; `@inertiaHead` outputs the `<Head>` tags.
4. In the browser, `resources/js/app.tsx` calls `createInertiaApp()` and hydrates the server-rendered markup.

Page resolution is automatic: the `@inertiajs/vite` plugin maps the component name `home` to `resources/js/pages/home.tsx`. Do **not** add a `resolve` callback or `import.meta.glob` to `app.tsx`; those are Inertia v1/v2 patterns.

## Getting Started

```bash
composer run setup   # composer install, .env, key, migrate, npm install, npm run build
composer run dev     # runs `php artisan dev`: Laravel server, Vite dev server, etc.
```

Open the URL in `APP_URL` (`http://localhost:8000`).

Note: `.npmrc` sets `ignore-scripts=true`, so npm package install scripts do not run.

## Commands

| Command | What it does |
|---|---|
| `composer run dev` | Starts all dev processes (Laravel server + Vite dev server with SSR) |
| `npm run build` | Production client build **and** SSR build (`vp build && vp build --ssr`) → `public/build/`, `bootstrap/ssr/` |
| `npm run check` / `npm run check:fix` | Vite+ lint and format check / auto-fix |
| `npm run types:check` | `tsc --noEmit` |
| `composer run lint` | Pint (format PHP) |
| `composer run types:check` | PHPStan / Larastan |
| `composer run test` | Pint check + PHPStan + Pest |
| `composer run ci:check` | Everything: frontend check, TS types, and `composer test` |
| `php artisan test --compact` | Pest only |

Run `composer run ci:check` before committing.

## Server-Side Rendering

- Controlled by `INERTIA_SSR` in `.env` (`config/inertia.php` → `ssr.enabled`). Set it to `false` to turn SSR off.
- **Development:** no extra process is needed. The Vite dev server serves SSR at `/__inertia_ssr`.
- **Production:** run `npm run build`, then keep the SSR server running alongside PHP with `php artisan inertia:start-ssr` (e.g. under Supervisor). It listens on `http://127.0.0.1:13714`.
- Because pages render on the server too, page components must not touch `window`, `document` or `localStorage` during render. Put that code in `useEffect`.

To verify SSR, the raw HTML should contain the rendered markup, for example:

```bash
curl -s http://127.0.0.1:8000 | grep data-server-rendered
# <div data-server-rendered="true" id="app"><h1>Akkur</h1></div>
```

## Conventions

### Pages
- One default-exported component per file in `resources/js/pages/`; file names are lowercase (e.g. `home.tsx`), and the name passed to `Inertia::render()` matches the path without extension.
- Use `<Link>` from `@inertiajs/react` for internal navigation, not `<a>`.
- Use `<Head title="...">` for page titles.
- Forms: prefer Inertia's `<Form>` component, or `useForm`. Use `useHttp` for plain JSON requests that should not change the page.

### Routes and URLs
- Name every route. On the frontend, import typed route helpers from `@/routes/...` or controller actions from `@/actions/...` (Wayfinder) instead of hard-coding URLs. These files are regenerated by the Vite plugin.

### Imports
- Use the `@/` alias for `resources/js` (e.g. `import { cn } from '@/lib/utils'`).

### UI components
- Add shadcn components with the shadcn CLI; they go in `resources/js/components/ui/`.
- After adding one, make sure it imports `cn` from `@/lib/utils` (the alias set in `components.json`), not from a separate `cn` package.
- Theme colors are CSS variables in `resources/css/app.css`. Dark mode uses the `.dark` class.
- Font: Geist (`@fontsource-variable/geist`).

### Shared props
- Server-side shared props live in `HandleInertiaRequests::share()`. Keep the TypeScript declaration in `resources/js/types/global.d.ts` (`sharedPageProps`) in sync whenever you add or remove one.

### PHP
- Follow Laravel conventions and create files with `php artisan make:* --no-interaction`.
- Explicit return types and parameter types; constructor property promotion; curly braces on all control structures.
- Run `vendor/bin/pint --dirty` after editing PHP.

### Tests
- Pest feature tests by default (`php artisan make:test --pest Name`). Use model factories.

## Environment

Key `.env` values (see `.env.example`):

| Variable | Value | Notes |
|---|---|---|
| `APP_URL` | `http://localhost:8000` | |
| `APP_LOCALE` | `id` | App language is Indonesian; `<html lang="id">` |
| `APP_FALLBACK_LOCALE` | `en` | |
| `DB_CONNECTION` | `sqlite` | |
| `INERTIA_SSR` | `true` | Enables SSR |
| `VITE_APP_NAME` | `${APP_NAME}` | Available in JS as `import.meta.env.VITE_APP_NAME` |

## Production Defaults

`AppServiceProvider` sets the following:
- Dates are `CarbonImmutable`.
- Destructive DB commands (e.g. `migrate:fresh`) are blocked in production.
- In production, passwords must be at least 12 characters with mixed case, letters, numbers and symbols, and must not appear in known data breaches.

## Git

- Default branch: `main`.
- Git-ignored: `.env`, `vendor/`, `node_modules/`, `public/build/`, `public/hot`, `bootstrap/ssr/`, Wayfinder output, and AI tooling files (`AGENTS.md`, `CLAUDE.md`, `.claude/`, `boost.json`, `.mcp.json`).
