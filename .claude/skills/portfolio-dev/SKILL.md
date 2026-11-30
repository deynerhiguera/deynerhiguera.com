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
| `src/lib/site.ts` | Site name, URL and section ids |

- English has no URL prefix and Spanish lives under `/es`. The rewrites and
  redirects are in `next.config.ts`.
- Read the language with `getI18n()` (Server Components only). Client Components
  receive strings as props.
- Colors are tokens in `src/app/globals.css`. Use `accent` for fills and
  `accent-text` for text, so dark mode stays readable.
- Cache Components is enabled: wrap anything time dependent in `"use cache"`.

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

Closes #N

## ¿Qué hace este PR?

## Cambios realizados

## Cómo probar

## Evidencia

## Checklist

- [ ] El proyecto compila correctamente
- [ ] Probado localmente
- [ ] No hay código comentado
- [ ] No hay logs temporales
- [ ] La rama está actualizada con main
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
| `NEXT_PUBLIC_SITE_URL` | Optional. Defaults to `https://deynerhiguera.com` |

Secrets are set in Vercel only and never committed.
