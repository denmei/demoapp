# Decision log

Record of notable design and implementation decisions for this project.

---

## 2025-02-03 — Task background colors (green, yellow, red, blue)

**Decision:** Each task has a background color chosen at random from four options: green, yellow, red, blue.

**Details:**
- Color is assigned when a task is created via `pickRandomTaskColor()`.
- Color is stored on the task object and persisted in localStorage so it survives reloads.
- Existing tasks without a `color` field get one assigned on load (migration in `loadTasks()`).
- CSS applies backgrounds via `data-color` on the task row: `[data-color="green"]`, etc. (light tints: `#dcfce7`, `#fef9c3`, `#fee2e2`, `#dbeafe`).

**Rationale:** Visual variety and quick scanning of the task list; colors are soft so they don’t overpower the content.
