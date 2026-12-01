# Todo App

A task list with filters, search, priority, due dates and a light/dark theme. Everything is stored in the browser — no backend, no accounts.

**Demo:** https://todo-app-seven-mu-97.vercel.app/

## Features

- Add tasks with a priority (low, medium, high) and an optional due date.
- Edit a title in place: `Enter` saves, `Escape` cancels. Priority and due date are edited inline too, and the due date can be cleared.
- Complete, delete, and undo the last deletion from a 5-second toast. The same toast also undoes a clear-completed.
- Clear every completed task at once.
- Filter by all, active, completed or overdue, and search text ignoring accents and case.
- Sort by most recent, priority or due date.
- Total, pending and completed counters.
- Light and dark theme, applied before the first render from the stored preference.
- `localStorage` persistence with automatic migration from previous data shapes.
- Usable from 375 px up: on narrow screens the sidebar spans the full width instead of squeezing the content.

## Stack

| Tool                  | Role                                                  |
| --------------------- | ----------------------------------------------------- |
| React 19 + TypeScript | UI and types                                          |
| Vite                  | Dev server and build                                  |
| Tailwind CSS v4       | Styles and theme tokens                               |
| Zod                   | Form and stored-data validation                       |
| ESLint + Prettier     | Linting and formatting, enforced by a pre-commit hook |

## Getting started

Requires Node 22 and pnpm 12.

```bash
pnpm install
pnpm dev
```

## Scripts

| Command        | What it does                    |
| -------------- | ------------------------------- |
| `pnpm dev`     | Dev server                      |
| `pnpm build`   | Type check and production build |
| `pnpm preview` | Serve the production build      |
| `pnpm lint`    | ESLint                          |
| `pnpm format`  | Prettier over the whole project |

The same checks run in CI on every pull request and on `main`.

## Structure

```
src/
  components/
    Atoms/        Button, Input, Time, Badged, Link
    Molecules/    AddTask, TaskItem, Filters, SearchBar, Statistics, ...
    Organism/     Aside, Header, TaskList, Footer
  context/        Theme: context, provider and hook in separate files
  hooks/          useTasks: reducer plus persistence
  models/         Types and Zod schemas
  reducers/       tasksReducer: a pure function holding every action
  utils/          Storage, search, date formatting and UI copy
```

## Design decisions

**Task state lives in a reducer.** `tasksReducer` is a pure function with named actions (`task/add`, `task/toggle`, `task/update`, `task/remove`, `task/restore`, `task/clear-completed`). It does not need React to run, and a new action has exactly one place to be written. The `id` and `createdAt` of a new task are produced at the dispatch site, so the reducer touches neither `crypto` nor `Date`, and the switch is exhaustive so a new action cannot be added without handling it.

**Persistence does not clobber data on mount.** `useTasks` writes to `localStorage` after every change, but not on the first render. A corrupted stored payload is discarded in memory and is not overwritten on disk until the user makes a real change.

**Storage is versioned.** The key is `todo-app/tasks:v2`, and migration is a single `v1`→`v2` hop done on read: the `v1` payload is validated with the old schema and given the default priority, then written to `v2`. The legacy key is removed only when that write succeeds, so a failed write leaves the old copy intact.

**Stored data is validated with Zod.** A payload that does not match the schema is discarded instead of crashing the app. Same rule for forms: adding and editing share `taskSchema`.

**The theme context is split across three files.** `themeContext`, `ThemeProvider` and `useTheme` are separate so Vite's Fast Refresh keeps working; it warns when a module exports both components and hooks.

**Colors and shadows are tokens.** They live in `@theme` inside `style.css`, and the light theme overrides them through `[data-theme='light']`. Shadows use a real CSS variable instead of Tailwind's `--shadow-*`, because that utility inlines the color and cannot be swapped per theme.

**Components have one responsibility each.** `App` owns the filter, the search term and the last removed task. `TaskItem` owns its own editing state. `TaskList` and `Aside` take props and report upwards.

**Accessibility is part of the UI.** Icon-only links are named after their network, an overdue date is announced as "Vencida" instead of relying on colour alone, and focus moves to the task list after a delete so it never falls back to the body.

## Author

[14BryanEspinoza](https://github.com/14BryanEspinoza)
