# Demoapp — Simple task list

A minimal web app to manage tasks. Built for testing purposes.

## Features

- **Task list** — Each task shows name, description, and due date/time (if set).
- **Complete tasks** — Tick the checkbox next to a task; it is marked complete and removed from the list.
- **Persistence** — Tasks are stored in the browser (localStorage) and survive page reloads and new sessions.

## How to run

1. Open the project folder in your terminal.
2. Serve the app with any static server. Examples:

   **Python 3:**
   ```bash
   python3 -m http.server 8000
   ```

   **Node (npx):**
   ```bash
   npx serve .
   ```

3. In your browser, go to `http://localhost:8000` (or the port your server uses).

You can also open `index.html` directly in the browser; persistence will still work, but some browsers restrict localStorage when using `file://`.

## Tech

- Plain HTML, CSS, and JavaScript.
- No build step or dependencies.
