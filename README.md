# Todo List App

A simple todo list app built with Next.js 16, TypeScript and Tailwind CSS.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- React 19

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## What it does

- Add, edit, delete todo items
- Mark items as done / undone
- Rename the list (click the title)
- Search/filter items in real time
- Sort by name (A→Z or Z→A) or keep the default order
- Reorder items manually with the up/down arrows (only available in default sort)
- Progress bar showing how many items are done
- Everything is saved to localStorage so it persists on refresh

## Project structure

```
src/
  app/
    page.tsx          # main page, all the state lives here
    layout.tsx
    globals.css
  components/
    AddTodoInput.tsx
    ProgressBar.tsx
    RenameModal.tsx
    SearchSortBar.tsx
    TodoItem.tsx
  lib/
    types.ts          # Todo and SortMode types
```
