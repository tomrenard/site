# site

Personal website, live at tomrenard.site. `README.md` covers the commands and the content files.

## Git

- Work on a branch, open a pull request to `main`, then squash merge. A merge deploys to production.
- Before a merge: `pnpm exec tsc --noEmit` and `pnpm build` pass.

## Content

- `content/resume.ts` is the only source for the work history. After a change, run `pnpm resume` and commit the PDF.
- Do not add a claim, a number or a date that the owner did not confirm.
- Copy is plain and short: no em dashes, no buzzwords, one line per side project.

## Design

- Keep the Swiss grid, the scroll-driven marquee and the content-only page transition. The marquee never plays by itself (WCAG 2.2.2).
- Use `overflow: clip`, not `hidden`, on a parent of an element with `animation-timeline: view()`. `hidden` freezes the animation.
- Check a UI change in Chromium, Firefox and WebKit, at 1512 px and 390 px. Look for sideways scroll, cut text and overlaps.
- Check page transitions in a real Chrome window. Playwright screenshots can miss them.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
