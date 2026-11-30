# deynerhiguera.com

Personal website and interactive resume of Deyner Higuera.

A crew of labeled cursors builds each section like a live design-tool session.
The content is server rendered, so it reads the same with the animation off.

It has English and Spanish versions, light and dark themes, a command palette
(Cmd/Ctrl+K), case studies, a one-page printable resume and an optional assistant
that answers questions about the resume with AI.

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and the Claude API,
deployed on Vercel.

## Run it

Requires Node.js 24.

```bash
npm ci
npm run dev
```

| Command | Purpose |
|---|---|
| `npm run lint` | ESLint |
| `npm run typecheck` | Route types and TypeScript |
| `npm test` | Unit tests |
| `npm run build` | Production build |
| `npm run cv:pdf` | Regenerate the resume PDFs after a build |
| `npm run check` | All of the above, run before pushing |

Architecture and deploy steps are in
[`.claude/skills/portfolio-dev/SKILL.md`](.claude/skills/portfolio-dev/SKILL.md).

## Credits

- Section order inspired by [RyHarJr/portofoliov2](https://github.com/RyHarJr/portofoliov2)
  (MIT License). No code, text or artwork was copied from it.
- The "crew of cursors" idea is inspired by
  [UX Pilot Labs](https://uxpilot.ai/labs/cursor-animation). The implementation here
  is original.
