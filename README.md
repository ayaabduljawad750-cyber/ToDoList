# ToDoList

A clean and simple task management app built with React and Material UI. Add, edit, complete, and delete tasks — your data is saved automatically in the browser and survives page refreshes.

## Features

- **Add tasks** — type a title and press **Add**.
- **Edit tasks** — change the title and details from a dialog.
- **Mark as complete** — toggle the checkmark; completed tasks get a strikethrough.
- **Delete tasks** — with a confirmation dialog to prevent mistakes.
- **Filter tasks** — show **All**, **I did it** (completed), or **I did not it** (pending) using toggle buttons.
- **Automatic persistence** — tasks are saved to `localStorage` and restored on load.
- **Snackbar feedback** — a toast notification confirms every add, edit, delete, and completion action.

## Tech Stack

- [React](https://reactjs.org/) 19 — bootstrapped with [Create React App](https://github.com/facebook/create-react-app)
- [Material UI (MUI)](https://mui.com/) v7 + Emotion for components and theming
- Context API + `useReducer` for state management
- [uuid](https://www.npmjs.com/package/uuid) for unique task IDs
- `localStorage` for data persistence

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (npm comes with it)

### Installation

```bash
# 1. Install dependencies
npm install
```

### Run the app

```bash
# 2. Start the development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser. The page reloads when you make changes.

### Other scripts

| Command         | Description                                             |
| --------------- | ------------------------------------------------------- |
| `npm test`      | Launches the test runner in interactive watch mode.     |
| `npm run build` | Builds the app for production into the `build` folder.  |

## Usage

1. **Add a task** — type a title in the input field and click **Add**. The button stays disabled until you type something.
2. **Complete a task** — click the green checkmark on a task. It gets a strikethrough and moves to the "I did it" group.
3. **Filter tasks** — use the toggle buttons above the list to view **All**, **I did it**, or **I did not it**.
4. **Edit a task** — click the blue pencil icon, update the title/details in the dialog, then click **Edit**.
5. **Delete a task** — click the trash icon and confirm in the dialog.
6. **Persistence** — everything you do is stored in `localStorage`, so your tasks are still there when you close and reopen the app.

## How It Works

The app uses React's **Context API** with a `useReducer` pattern to manage all task state:

```
App
└── ThemeProvider            ← MUI theme (primary color #e65100)
    └── SnackbarProvider     ← toast notifications
        └── TodosProvider    ← task state (useReducer)
            └── ToDoList
                ├── DialogDelete  ── confirm delete
                ├── DialogUpdate  ── edit title/details
                └── ToDo          ── individual task card
```

### State flow

- `TodosProvider` (in `src/contexts/todosContext.js`) wraps the app and exposes `{ todos, dispatch }`.
- All changes go through `dispatch`, handled by `TodosReducer` in `src/reducers/TodosReducer.js`.
- Reducer actions:
  - `getTodos` — loads tasks from `localStorage` on first render.
  - `Add` — creates a task with a `uuid`, appends it, and saves.
  - `Update` — replaces the title/details of an existing task and saves.
  - `Delete` — removes a task and saves.
  - `StateComplete` — toggles the `isCompleted` flag (which controls the strikethrough) and saves.
- Every mutation writes the latest state to `localStorage` under the key `Todos`, so the list persists between sessions.
