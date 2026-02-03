const STORAGE_KEY = "demoapp-tasks";
const MAX_NAME_LENGTH = 200;
const MAX_DESC_LENGTH = 2000;
const TASK_COLORS = ["green", "yellow", "red", "blue"];

const form = document.getElementById("add-task-form");
const taskListEl = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");

const nameInput = document.getElementById("task-name");
const descriptionInput = document.getElementById("task-description");
const dueDateInput = document.getElementById("task-due-date");
const dueTimeInput = document.getElementById("task-due-time");

if (!form || !taskListEl || !emptyState) {
  console.error("Required DOM elements missing.");
  throw new Error("App cannot start: missing DOM elements.");
}

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const data = JSON.parse(raw);
    const tasks = Array.isArray(data) ? data : [];
    let migrated = false;
    tasks.forEach((t) => {
      if (!t.color || !TASK_COLORS.includes(t.color)) {
        t.color = pickRandomTaskColor();
        migrated = true;
      }
    });
    if (migrated) saveTasks(tasks);
    return tasks;
  } catch (e) {
    console.error("Tasks load failed:", e);
    return [];
  }
}

function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (e) {
    if (e.name === "QuotaExceededError") {
      console.error("Storage full; tasks not saved.");
    } else {
      console.error("Tasks save failed:", e);
      throw e;
    }
  }
}

function generateId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

function pickRandomTaskColor() {
  return TASK_COLORS[Math.floor(Math.random() * TASK_COLORS.length)];
}

function formatDue(dueDate, dueTime) {
  if (!dueDate) return null;
  const parts = [dueDate];
  if (dueTime) parts.push(dueTime);
  return parts.join(" ");
}

function renderTask(task) {
  const li = document.createElement("li");
  li.className = "task-item";
  li.dataset.id = task.id;
  li.dataset.color = task.color || pickRandomTaskColor();

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-checkbox";
  const safeName = String(task.name || "").replace(/"/g, "&quot;");
  checkbox.setAttribute("aria-label", `Mark "${safeName}" as complete`);

  const content = document.createElement("div");
  content.className = "task-content";

  const nameEl = document.createElement("p");
  nameEl.className = "task-name";
  nameEl.textContent = task.name;

  content.appendChild(nameEl);

  if (task.description && task.description.trim()) {
    const descEl = document.createElement("p");
    descEl.className = "task-description";
    descEl.textContent = task.description;
    content.appendChild(descEl);
  }

  const due = formatDue(task.dueDate, task.dueTime);
  if (due) {
    const dueEl = document.createElement("p");
    dueEl.className = "task-due";
    dueEl.textContent = `Due: ${due}`;
    content.appendChild(dueEl);
  }

  checkbox.addEventListener("change", () => {
    const tasks = loadTasks().filter((t) => t.id !== task.id);
    saveTasks(tasks);
    li.remove();
    updateEmptyState();
  });

  li.appendChild(checkbox);
  li.appendChild(content);
  taskListEl.appendChild(li);
}

function updateEmptyState() {
  const count = taskListEl.querySelectorAll(".task-item").length;
  emptyState.hidden = count > 0;
}

function renderTasks(tasks) {
  taskListEl.innerHTML = "";
  tasks.forEach(renderTask);
  updateEmptyState();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameInput.value.trim().slice(0, MAX_NAME_LENGTH);
  if (!name) return;

  const tasks = loadTasks();
  const task = {
    id: generateId(),
    name,
    description: descriptionInput.value.trim().slice(0, MAX_DESC_LENGTH),
    dueDate: dueDateInput.value || null,
    dueTime: dueTimeInput.value || null,
    color: pickRandomTaskColor(),
  };

  tasks.push(task);
  saveTasks(tasks);
  renderTask(task);
  updateEmptyState();

  nameInput.value = "";
  descriptionInput.value = "";
  dueDateInput.value = "";
  dueTimeInput.value = "";
  nameInput.focus();
});

// Initial load
const tasks = loadTasks();
renderTasks(tasks);
