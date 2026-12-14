const STORAGE_KEY = "todo-list-items";

const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const list = document.querySelector("#todo-list");
const emptyState = document.querySelector("#empty-state");
const filters = document.querySelectorAll(".filter");
const clearCompletedButton = document.querySelector("#clear-completed");

let todos = loadTodos();
let currentFilter = "all";

function loadTodos() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function escapeText(value) {
  const element = document.createElement("span");
  element.textContent = value;
  return element.innerHTML;
}

function render() {
  const visibleTodos = todos.filter((todo) => {
    if (currentFilter === "active") return !todo.completed;
    if (currentFilter === "completed") return todo.completed;
    return true;
  });

  list.innerHTML = visibleTodos.map((todo) => `
    <li class="todo-item${todo.completed ? " completed" : ""}" data-id="${todo.id}">
      <button class="check" type="button" aria-label="${todo.completed ? "Mark as active" : "Mark as completed"}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l4 4 10-10" /></svg>
      </button>
      <span class="todo-text">${escapeText(todo.text)}</span>
      <button class="delete" type="button" aria-label="Delete task">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7h16M9 7V4h6v3M8 7l1 13h6l1-13M10.5 11v5M13.5 11v5" />
        </svg>
      </button>
    </li>
  `).join("");

  emptyState.classList.toggle("hidden", visibleTodos.length > 0);

  const completedCount = todos.filter((todo) => todo.completed).length;
  const remainingCount = todos.length - completedCount;
  const progress = todos.length ? Math.round((completedCount / todos.length) * 100) : 0;

  document.querySelector("#all-count").textContent = todos.length;
  document.querySelector("#active-count").textContent = remainingCount;
  document.querySelector("#completed-count").textContent = completedCount;
  document.querySelector("#progress-count").textContent = `${completedCount} of ${todos.length} completed`;
  document.querySelector("#progress-bar").style.width = `${progress}%`;
  document.querySelector("#remaining-count").textContent =
    `${remainingCount} ${remainingCount === 1 ? "task" : "tasks"} left`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos.unshift({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    text,
    completed: false,
  });
  input.value = "";
  saveTodos();
  render();
  input.focus();
});

list.addEventListener("click", (event) => {
  const item = event.target.closest(".todo-item");
  if (!item) return;

  const todo = todos.find((entry) => entry.id === item.dataset.id);
  if (!todo) return;

  if (event.target.closest(".check")) {
    todo.completed = !todo.completed;
    saveTodos();
    render();
  } else if (event.target.closest(".delete")) {
    item.classList.add("removing");
    window.setTimeout(() => {
      todos = todos.filter((entry) => entry.id !== todo.id);
      saveTodos();
      render();
    }, 180);
  }
});

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    currentFilter = filter.dataset.filter;
    filters.forEach((entry) => entry.classList.remove("active"));
    filter.classList.add("active");
    render();
  });
});

clearCompletedButton.addEventListener("click", () => {
  const completedItems = list.querySelectorAll(".todo-item.completed");
  if (!completedItems.length) return;

  completedItems.forEach((item) => item.classList.add("removing"));
  window.setTimeout(() => {
    todos = todos.filter((todo) => !todo.completed);
    saveTodos();
    render();
  }, 180);
});

const date = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
}).format(new Date());
document.querySelector("#current-date").textContent = date;

render();
