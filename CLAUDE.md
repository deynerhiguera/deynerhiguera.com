@AGENTS.md

# deynerhiguera.com

Personal website and interactive resume. Next.js App Router, TypeScript strict,
Tailwind CSS 4, Framer Motion. Deployed on Vercel.

Use the `portfolio-dev` skill (`.claude/skills/portfolio-dev/SKILL.md`) for
architecture details, the pull request template and deploy steps.

## Authorship (mandatory)

- The only author is `deynerhiguera`.
- No `Co-Authored-By` trailers, no "Generated with" lines and no AI attribution in
  commits, pull request titles or pull request descriptions.
- Before pushing or opening a pull request, check that the active `gh` account is
  `deynerhiguera`.
- Never push without confirmation. Never merge: the owner reviews and merges.
- Never force push to `main` or `develop`.
- Pull requests target `develop`.

## Git

- Conventional Commits in English, imperative mood, 72 characters at most.
- Many small commits. Each one should lint, typecheck and build.
- Version 1 ships in two pull requests:
  1. Foundation and the cursor crew on the hero (issues #1, #2), merged
  2. Everything else, with the assistant as the last commits (issues #3 to #12)
- No GitHub Actions. Run `npm run check` locally before pushing.
- Branch names: `<type>/<issue>-short-description`.
- Pull request titles in English; descriptions in Spanish, with screenshots.

## Content

- Invent nothing: no metrics, clients, testimonials or dates. Unknown values stay
  as `[PLACEHOLDER]`.
- Confirm facts with the owner, two or three questions at a time.
- Never publish a phone number, messaging link, map, birthplace, student ID or GPA.
- Email is offered only through a copy button.
- The source resume file is never committed.
- Every string exists in `en.ts` and `es.ts`.

## Brand

- Dark only: background `#090917` (sections alternate with `#1c1e27`), text
  `#f2f3f4`, muted `#b1b2b3`, one accent `#854ce6` (with `#9d6af0`, `#6714b4` and
  `#c4a0ff` for gradients and soft text). No theme toggle.
- Headings and body in Bricolage Grotesque, through `next/font`. Headings bold and
  uppercase.
- Large headings, generous white space, scroll-driven motion.
- The downloadable resume follows the Harvard format: white, black, Times New Roman,
  one column.
- Tagline: "Focus today. Build tomorrow. All in." (English in both languages).

## Quality bar

- Lighthouse 95+ in every category, mobile first.
- Content is server rendered; animation is only visual.
- Respect `prefers-reduced-motion`; everything works with a keyboard.

## Commands

```bash
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
npm run check   # all four, required before a push
```
