<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Design skills for this project

UI work follows the installed skills, not personal taste:

- `.claude/skills/landing-page-design/SKILL.md` (from `elayadesign/ai-design-skills`, MIT) is the source of truth for layout, visual hierarchy, typography, spacing, radius, motion and copy.
- `.agents/skills/landing-page-design/` holds the same file for other agents.
- `src/app/globals.css` implements its tokens and named text styles. Use those classes instead of ad hoc sizes, weights and colours.
- Scope is UI only: no backend, no network calls, no real APIs. Sample numbers and reviews are marked as prototype data.
