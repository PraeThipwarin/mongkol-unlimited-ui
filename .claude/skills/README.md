# Design skills

Installed from [elayadesign/ai-design-skills](https://github.com/elayadesign/ai-design-skills) (MIT).

| Skill | Installed at | Used for |
| --- | --- | --- |
| `ai-design-skills` (the collection) | this folder, source of the skills below | All design rules for web UI in this project |
| `landing-page-design` | `.claude/skills/landing-page-design/` and `.agents/skills/landing-page-design/` | Layout, visual hierarchy, typography, spacing, component UI and landing page copy |

## Reading order for any UI work

1. `.claude/skills/landing-page-design/SKILL.md` — Part A decides the page argument, Part B is the visual system.
2. `src/app/globals.css` — the tokens and the named text styles that implement Part B.
3. `src/components/` — shared UI that already follows the rules (nav, reveal, tagline, form, icons).

## Rules that are easy to break

- Type sizes come only from the type scale steps in `globals.css`.
- Spacing comes only from the spacing table (2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96px).
- No background gradients. Only the hero heading uses a text gradient.
- Motion uses `--ease-base` (`cubic-bezier(0.22, 1, 0.36, 1)`), animates transform and opacity only, and has a reduced motion path.
- Thai copy needs Thai glyphs: Geist covers Latin, Noto Sans Thai is its script fallback.
