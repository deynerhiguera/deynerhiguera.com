---
name: portfolio-dev
description: Rules, architecture and deploy steps for deynerhiguera.com. Use when building, reviewing or releasing any part of this site.
---

# Portfolio development

The working rules (authorship, Git, content, brand, quality) are in `CLAUDE.md` at
the repository root. They apply to every change.

## Architecture

| Path | Responsibility |
|---|---|
| `src/app/[locale]/` | Root layout and pages. `en` and `es` are prerendered |
| `src/app/global-not-found.tsx` | Bilingual 404 for unmatched URLs |
| `src/i18n/` | Locale config, typed dictionaries, `getI18n()` |
| `src/components/layout/` | Header and footer |
| `src/components/sections/` | Page sections |
| `src/components/theme/` | Light and dark theme |
| `src/components/crew/` | Cursor crew animation |
| `src/components/cv/` | Printable resume sheet |
| `src/components/assistant/` | Chat panel |
| `src/content/` | Resume content: single source for pages, `/cv` and the assistant |
| `src/lib/assistant/` | Retrieval, prompt, rate limits and request checks |
| `src/app/api/ask/` | Server route that calls the Claude API |
| `src/lib/site.ts` | Site name, URL and section ids |
| `scripts/` | Resume PDF generation and its freshness test |

- English has no URL prefix and Spanish lives under `/es`. The rewrites and
  redirects are in `next.config.ts`.
- Read the language with `getI18n()` (Server Components only). Client Components
  receive strings as props.
- Colors are tokens in `src/app/globals.css`. Use `accent` for fills and
  `accent-text` for text, so dark mode stays readable.
- Every page is static. Unknown languages and project slugs are real 404s.

## Content changes

Edit `src/content/` (both languages). If the resume changes, run
`npm run build && npm run cv:pdf` and commit the new PDFs; `npm test` fails when
they are stale or longer than one page. PDF generation needs a local Chrome
(`CHROME_PATH` overrides the macOS default).

## Ask my resume

- BM25 keyword retrieval over `src/lib/assistant/knowledge.ts`, then one streamed
  call to `claude-opus-5-5` with low effort. Server-side refusal fallback is on.
- The panel only renders, and the route only answers, when `ANTHROPIC_API_KEY` is
  set and, in production, a shared rate limit store is configured.
- Limits per visitor: 5 a minute and 30 a day. Whole site: 200 a day
  (`limit.ts`). Also set a monthly spend limit in the Claude Console.
- Both are read at build time, so redeploy after changing them.
- To test without a key, point `ANTHROPIC_BASE_URL` at a local stand-in.

## Cursor crew

Mark a section with `data-crew-section` and each element to build with
`data-build="text" | "box" | "image"`. `data-build-by="deyner"` assigns a cursor.

- Do not nest `data-build` elements.
- Text elements should hug their content (`w-fit`), so the selection frame fits.
- `initScript.ts` alone decides whether the animation runs (reduced motion,
  low-end device, data saver, previous skip, late JavaScript, URL with a `#section`).
- Content is hidden only with `clip-path`, so it stays in the accessibility tree.
- `plan.ts` and `typing.ts` are pure and unit tested.
- The first screen must finish within 4 seconds; timings are in `config.ts`.

Lighthouse counts clipped text as painted, so its LCP does not measure when the
build finishes. Check the real finish time as well.

## Pull request template

Title in English (conventional commit style). Description in Spanish:

```markdown
## Issues

Refs #N

## ¿Qué hace este PR?

## Cambios realizados

## Cómo probar

## Evidencia

## Checklist

- [ ] El proyecto compila correctamente
- [ ] Probado localmente
- [ ] No hay código comentado
- [ ] No hay logs temporales
- [ ] La rama está actualizada con develop
- [ ] Se agregaron pruebas si aplica
- [ ] Se actualizó documentación si aplica
```

Screenshots live in the orphan branch `pr-assets`, never in the feature branch.

## Verify before a pull request

1. `npm run check` (this repository does not use GitHub Actions)
2. `npm start`, then check both languages, both themes, a 390px wide screen,
   keyboard navigation and reduced motion.
3. Run Lighthouse on mobile and desktop.

## Deploy

### First time

1. In Vercel, choose **Add New → Project** and import
   `deynerhiguera/deynerhiguera.com`.
2. Set the framework preset to **Next.js** (it is not detected while `main` has no
   application code) and deploy. Every pull request then gets a preview URL and
   `main` deploys to production.

### Domain

1. Register `deynerhiguera.com`, in Vercel or at any registrar.
2. In the Vercel project, open **Settings → Domains** and add
   `deynerhiguera.com` and `www.deynerhiguera.com`, redirecting `www` to the apex.
3. If the domain was bought elsewhere, create at that registrar exactly the records
   Vercel shows: an `A` record for the apex (`@`) and a `CNAME` for `www`.
4. Wait until Vercel reports a valid configuration; HTTPS is issued automatically.

### Environment variables

| Name | Needed for |
|---|---|
| `ANTHROPIC_API_KEY` | Assistant |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Assistant rate limit. The `KV_REST_API_*` names also work |
| `NEXT_PUBLIC_SITE_URL` | Optional. Defaults to `https://deynerhiguera.com` |

Secrets are set in Vercel only and never committed. For the rate limit, add an
Upstash Redis database from the Vercel Marketplace and connect it to the project.
