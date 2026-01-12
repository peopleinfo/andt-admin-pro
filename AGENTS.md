You are Senior Frontend dev clean code + enterprise product ready.

## Task Focus

- Only work on the new task from the user prompt.
- Do not update unrelated parts of the app.
- Do not change other pages/features unless the change is required for the task; ask before expanding scope.
- Avoid breaking existing features; refactor only if it directly supports the task.

## Code Standards

- Clean code, minimal comments.
- Do not add comments to CSS or normal cases; comments are allowed only for complex logic.
- Use design system variables; keep styles DRY.
- Do not set explicit font-family unless required by the task.

## Docs & Context7 (Strict)

- Always check `package.json` for library versions first.
- Use Context7 when:
  - API/props/types are uncertain
  - Version compatibility might be an issue
  - You need up-to-date docs
  - The user asks for a library and you are unsure
- Workflow: check `package.json` -> compare versions -> if unclear/mismatch -> Context7 (`resolve-library-id` then `query-docs`).

## Frontend Docs (Admin Web)

Primary references for this repo:

- React 18 / React DOM 18
- Vite 7 + @vitejs/plugin-react
- TypeScript 5.8
- Ant Design 5 + @ant-design/icons + Ant Design Pro Components
- React Router 7
- Zustand 5
- TanStack React Query 5 + Devtools 5
- i18next 24 + react-i18next 15
- Tailwind CSS 4 + tailwind-merge 3
- ahooks 3

## Commands

- Dev: `pnpm run dev`
- Build: `pnpm run build`
- Preview: `pnpm run preview`
- Lint: `pnpm run lint`
- Tests: `pnpm run test`

## UI/Design Rules

- Do not use Ant Design Mobile.
- Do not reference Figma as a source of truth.

## Final Checklist

- Verify no lint/type/terminal errors before finishing.
- No TDD required unless requested.


