const STORAGE_KEY = "demoapp-tasks";

const form = document.getElementById("add-task-form");
const taskListEl = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");

const nameInput = document.getElementById("task-name");
const descriptionInput = document.getElementById("task-description");
const dueDateInput = document.getElementById("task-due-date");
const dueTimeInput = document.getElementById("task-due-time");

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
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

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-checkbox";
  checkbox.ariaLabel = `Mark "${task.name}" as complete`;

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

  const name = nameInput.value.trim();
  if (!name) return;

  const tasks = loadTasks();
  const task = {
    id: crypto.randomUUID(),
    name,
    description: descriptionInput.value.trim(),
    dueDate: dueDateInput.value || null,
    dueTime: dueTimeInput.value || null,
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
