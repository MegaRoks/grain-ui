# Grain UI

Motion-first React UI kit: TypeScript, Storybook, Vitest + Testing Library, design tokens as CSS custom properties.

## Quick start

```bash
npm install
npm run dev          # Storybook at http://localhost:6006
npm run test:watch   # tests in watch mode
```

| Script | What it does |
|---|---|
| `npm run dev` | Storybook |
| `npm test` | run all tests once |
| `npm run coverage` | coverage report |
| `npm run typecheck` | type checking |
| `npm run build` | build the library into `dist/` (ESM + CJS + `.d.ts` + `styles.css` + `fonts.css`) and check the size budget |
| `npm run build-storybook` | static Storybook in `storybook-static/` |
| `npm run new -- Name --group forms` | new component with a story and a test |

## Using in your projects

From GitHub (the build runs automatically via `prepare`):

```bash
npm i github:MegaRoks/grain-ui#v0.6.11
```

```tsx
import 'grain-ui/fonts.css';             // Geist fonts (separate .woff2 files) — skip if you bring your own
import 'grain-ui/styles.css';            // tokens and component styles
import { Button, Dialog, Input } from 'grain-ui';
import { Rocket } from 'grain-ui/icons';  // the whole Lucide set; only imported icons end up in the bundle

<Button iconStart={Rocket}>Launch</Button>
```

Peer dependencies: `react >= 18`, `react-dom >= 18`. Lucide comes with the kit (`grain-ui/icons`) — no separate install.

> `styles.css` includes a base reset for `body`, `a`, `:focus-visible` (see `src/styles/tokens/base.css`). If it gets in the way, remove the `base.css` import from `src/styles/index.css`.

## Components

- **Layout:** Box
- **Core:** Icon, Button, IconButton, Badge, Counter, Tag, Card, Text, Link, Quote, Prose
- **Forms:** Input, Textarea, Select, Checkbox, Radio, Switch, ChipGroup, ColorSwatches
- **Navigation:** Tabs + TabPanel, Accordion + AccordionItem, Sidebar + SidebarSection + NavItem, BottomNav
- **Data:** Table, List + ListItem, DescriptionList, CodeBlock + Code, LineChart, BarChart, Sparkline, Heatmap, CalendarHeatmap, Avatar, AvatarGroup
- **Overlays:** Dialog, BottomSheet, Popover, Tooltip
- **Feedback:** Toast, Spinner, Skeleton, LoadingRegion, Progress

Grain UI ships primitives only. Composite pieces — page frame, kanban column, empty state, callout, KPI tile — are composed in the app from `Box`, `Text` and the rest. A complete example lives in the *Patterns/Dashboard* story.

## Structure

```
src/
  components/<group>/<Name>/
    Name.tsx          component + prop types (JSDoc → Storybook docs)
    Name.stories.tsx  stories
    Name.test.tsx     tests
    Name.css          styles (for new components; imported from Name.tsx)
    index.ts
  styles/
    tokens/*.css      tokens: color, typography, spacing, radius, shadows, motion
    components/*.css  styles of the original components, by group
    fonts.css         Geist via @fontsource (shipped as dist/fonts.css)
    index.css         styles entry point
  hooks/  utils/
  docs/               Introduction, Tokens and Dashboard pages in Storybook
  index.ts            public API
scripts/
  new-component.mjs   component generator
  check-size.mjs      bundle size budget (runs after build)
```

## Adding a component

```bash
npm run new -- Accordion --group navigation
```

Creates `src/components/navigation/Accordion/` (tsx, css, stories, test, index) and adds the export to `src/index.ts`.

## Extending

- **Tokens.** Add new variables to `src/styles/tokens/*.css` — the *Foundations/Tokens* page in Storybook picks them up automatically.
- **Themes.** Set `<html data-theme="dark">`. Components use semantic tokens only (`--surface-*`, `--text-*`, `--status-*`, `--chart-*`); `src/styles/styles.test.ts` fails on raw palette steps such as `--gray-50` or `--white`. Missing a token? Add it to `semantic.css` for both themes.
- **Variants.** Add a value to the prop's union type and a `.gr-<name>--<variant>` modifier in CSS.
- **State.** Draw checked/open state from the DOM (`:checked`, `[aria-expanded]`, `[data-state]`), not from classes derived from props — otherwise uncontrolled usage breaks.
- **Overlays.** Dialog, BottomSheet, Popover and Tooltip render into `document.body` via `Portal` and are not clipped by `overflow:hidden`. For custom overlays use `useFloating`, `useFocusTrap`, `useScrollLock`.
- **Icons.** Import from `grain-ui/icons` (all of Lucide, version pinned by the kit) and pass the component: `iconStart={Rocket}`, `<Icon name={Rocket} />` — Grain UI applies its size and 1.75 stroke. Don't import `lucide-react` directly: you'd get a second version. Name strings (`icon="rocket"`) work for built-ins (`check`, `x`, `chevron-*`, `chevrons-up-down`, `info`, `circle-check`, `triangle-alert`, `circle-x`, `loader-circle`, `menu`) and for icons added with `registerIcons({ Rocket })`; an unregistered name logs a hint in dev.
