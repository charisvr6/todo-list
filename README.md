# Todo List App

A simple todo list app built with Next.js 16, TypeScript and Tailwind CSS.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- React 19

## Getting started

### Prerequisites

- Node.js 20 or higher — [download here](https://nodejs.org/)
- npm (comes with Node.js)

### Setup

```bash
# 1. Clone the repo
git clone https://github.com/charisvr6/todo-list.git
cd todo-list

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> **Note:** The `node_modules` and `.next` folders are not included in the repo (they're in `.gitignore`). Running `npm install` will download all dependencies automatically.

## What it does

- Add, edit, delete todo items
- Mark items as done / undone
- Rename the list (click the pencil icon next to the title)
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
