# Project conventions

Single-page portfolio site (React 18 + TypeScript + Vite) deployed to GitHub Pages. Features are built by an agent pipeline. Run it with `/aidlc <requirement, bug description, issue number or slug>`: it routes to the right `aidlc-*` command itself, so the others never need to be called by hand.

Detailed rules live in `.claude/rules/` (`clean-code.md`, `conversation.md`) and are auto-loaded. Respond in Thai when the user writes in another language; ask clarifying questions one at a time with A/B/C choices.

## Layout
```
requirement.md          user input (or inline text passed to /aidlc-run)
docs/
  adr/                  architecture decision records (0001-..., 0002-...)
  agents/               issue-tracker.md, triage-labels.md, domain.md
  decisions/            <slug>.md  autonomous-run decisions
  progress/             <slug>.md  teammate start/finish log
  reviews/              standards-<date>.md, spec-<date>.md
  blocked/              tickets the pipeline could not finish
  bugs/                 <slug>.md  /aidlc-fix logs when the root cause was not found
CONTEXT.md              domain context (single-context layout)
.claude/
  agents/               exploration, implementer, merger, reviewer-standards, reviewer-spec, fix-implementer, orchestrator
  commands/             aidlc (entry point), aidlc-run, aidlc-inception, aidlc-construct, aidlc-review, aidlc-fix
  rules/                clean-code.md, conversation.md
  skills/               agent skills
src/
  main.tsx, App.tsx     HashRouter + routes under shared Layout
  pages/                Home, Skills, Certificate, ProjectList, ProjectDetail, ProjectPrototype
  components/           presentational components (map over typed data)
  data/                 JSON content: Experience, Certificate, MySkill, Skills, TechStack, MenuName, ProjectData, About, Contact, CloudSkill
  interfaces/           globalInterfaces.ts  (one interface per JSON shape)
  styles/               globals.css, main.css
  __tests__/            Vitest + Testing Library (*.test.tsx, setup.ts)
```

## Pipeline
1. `/aidlc-inception` + `exploration-agent` -> spec and tickets under `docs/`
2. `/aidlc-construct` + `implementer-agent` (TDD, one worktree/branch `ticket/<id>`, max 3 in parallel) -> `merger-agent` merges into `integration/<slug>` with `--no-ff`, runs build/test
3. `/aidlc-review` + `reviewer-standards-agent` / `reviewer-spec-agent` -> `docs/reviews/`; `fix-implementer-agent` fixes findings; max 2 review-fix cycles

`/aidlc-run` chains all three autonomously. It never runs `git push` and never merges into `main`; it ends at a reviewed `integration/<slug>` branch.

## Stack rules
- ESM, TypeScript strict. Path alias `@/*` -> `src/*`; no `../../../` chains.
- Content is data-driven: edit JSON in `src/data/`, not components. Every JSON shape has an interface in `src/interfaces/globalInterfaces.ts`. Exception: a project detail page may use an override registered in `ProjectDetail.tsx` (ADR 0002).
- Routing: `HashRouter` (GitHub Pages subpath, `base: '/portfolio/'`). Routes: `/`, `/skills`, `/certificate`, `/project`, `/project/:id`. Don't hardcode route strings in multiple places.
- Styling mixes Ant Design, styled-components and Tailwind utilities. Match the sibling component; don't introduce a new system.
- Responsive logic: `window.resize` listener + `isComp` boolean prop (see `Home.tsx`). Pure visual responsiveness may use Tailwind breakpoints.
- Validate only at real boundaries (user input, network, `localStorage`); never validate typed JSON imports.
- Keep diffs focused: no unrelated refactors, no commented-out code, no TODOs without an owner.
- Traceability: ticket/spec ID appears in branch name (`ticket/<id>`) and in test names.

## Commands
```bash
npm run dev       # Vite dev server on port 3000
npm run build     # tsc typecheck + vite build -> dist/
npm run preview   # preview production build
npm run lint      # eslint src/**/*.{ts,tsx}
npm test          # vitest run
npm run deploy    # build + publish dist/ to gh-pages (CI also deploys on push to main)
```

## Definition of done
Tests green, `npm run lint` clean, `npm run build` passes, standards and spec reviews have no open findings, every acceptance criterion covered by a test.
