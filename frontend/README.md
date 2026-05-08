# Task Manager Frontend

React frontend for the Task Manager application.

## Folder Structure

```text
frontend/
  index.html
  package.json
  vite.config.js
  README.md
  src/
    App.jsx
    main.jsx
    styles.css
    api/
      tasksApi.js
    components/
      FilterBar.jsx
      TaskForm.jsx
      TaskItem.jsx
      TaskList.jsx
    constants/
      taskConstants.js
    hooks/
      useTasks.js
```

## Styling Approach

The app uses a single plain CSS file at `src/styles.css` to keep the implementation lightweight. Styles are organized by component class names, with responsive breakpoints for tablet and mobile layouts.

## State Management

State is managed locally in `App.jsx` with React hooks:

- `useState` for tasks, filters, loading, submitting, and error state.
- `useEffect` for initial API loading.
- `map()` for rendering task and filter collections.
- `useTasks` centralizes CRUD actions, filtering, and async UI state.

Redux and Context API are not used.

## API Integration

API calls live in `src/api/tasksApi.js`. During development, Vite proxies `/tasks` and `/health` to the backend at `http://localhost:3000`.

Set `VITE_API_BASE_URL` if you want to point the frontend directly at another API host.

## Run Instructions

Start the backend first:

```bash
cd ../backend
npm start
```

Then start the frontend:

```bash
cd ../frontend
npm install
npm run dev
```

Open `http://127.0.0.1:5173`.

## Build

```bash
npm run build
```
