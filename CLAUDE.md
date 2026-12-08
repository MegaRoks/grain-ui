# Grain UI — working notes for Claude

React UI kit of the user. Public repo: GitHub `MegaRoks/grain-ui`. Consumer: Agent Board
(`~/WebstormProjects/agent-board-dev`), dependency `"grain-ui": "github:MegaRoks/grain-ui#vX.Y.Z"`.
Structure, generator and extension rules are in `README.md`.

## What belongs here: primitives only

- Kit = primitives: `Box` (layout, spacing, surface, border, size through token-only props),
  `Text`, `Link`, `Button`, `Badge`, `Counter`, `Card`, `Icon`, form controls, `List`/`ListItem`
  (takes any items), `DescriptionList`, `Quote`, `Prose`, `CodeBlock`, `Table`, `Tabs`,
  `Accordion`, `Dialog`, `BottomSheet`, `Popover`, `Tooltip`, `Toast`, `Spinner`, `Skeleton`,
  `Progress`, charts and `Heatmap`. Containers like `Dialog`/`BottomSheet` take any children.
- A component that is just `Box` + `Text` composed (kanban column/card, section, page frame,
  empty state, callout, KPI tile) does **not** belong here — the app builds it from primitives.
  Removed for this reason: Stack/Inline/Grid, AppShell, Callout, EmptyState, Section, Stat,
  Kanban*.
- The app is missing something → add a **prop to a primitive** (e.g. `Box alignSelf`, `mx="auto"`,
  `h="screen"`), not a new composite.
- `as` is fine on `Box`/`Text` for semantic tags (`section`, `header`, `main`, `h3`, `ul`).
- CSS: semantic tokens only (`src/styles/styles.test.ts` fails on raw palette).
  Size budget: `scripts/check-size.mjs` (styles ≤ 60 KB, index.js ≤ 120 KB).

## Checks

`npm run typecheck`, `npm test`, `npm run build` (runs the size check). Raw `vitest`/`tsc`/`vite`
are blocked by the board's hook — use the npm scripts. CI (`.github/workflows/ci.yml`) also
builds Storybook.

## Trying an unreleased build in the board

`npm run build`, then from `agent-board-dev`:
`cp -R ~/WebstormProjects/grain-ui/dist/. node_modules/grain-ui/dist/` (`rm -rf` is denied).
`npm install` in the board restores the released version.

## Release (only when the user says «релиз»)

1. Feature branch → commit → push → `gh pr create` → wait `gh pr checks <n> --watch` →
   `gh pr merge <n> --merge --delete-branch` (merge commits, as in history).
2. On `main`: `npm version X.Y.Z --no-git-tag-version`, update the install line in `README.md`
   (`grain-ui#vX.Y.Z`), commit `chore: release vX.Y.Z` (package.json, package-lock.json, README),
   `git tag vX.Y.Z`, push `main` and the tag.
3. Board: set `grain-ui#vX.Y.Z` in `package.json`, `npm install`, `.claude/scripts/check.sh`,
   then the board's own release (see its `.claude/CLAUDE.md`).

Semver: removing or renaming an export → minor bump while < 1.0 (0.5 → 0.6).
Commits: English, `type(scope): subject`, ending with
`Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. No rebase/force push/amend.
