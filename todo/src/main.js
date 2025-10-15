// Data
let todos = [];
let filter = "all"; // all | active | completed
let editIndex = null;

// DOM Elements
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const emptyState = document.getElementById("empty-state");

const totalTodos = document.getElementById("total-todos");
const activeTodos = document.getElementById("active-todos");
const completedTodos = document.getElementById("completed-todos");

const filterAll = document.getElementById("filter-all");
const filterActive = document.getElementById("filter-active");
const filterCompleted = document.getElementById("filter-completed");

const clearCompleted = document.getElementById("clear-completed");

const editModal = document.getElementById("edit-modal");
const editForm = document.getElementById("edit-form");
const editInput = document.getElementById("edit-input");
const cancelEdit = document.getElementById("cancel-edit");

const toast = document.getElementById("success-toast");
const toastMessage = document.getElementById("toast-message");

// Utility Functions
function showToast(message) {
  toastMessage.textContent = message;
  toast.classList.remove("translate-x-full");
  setTimeout(() => {
    toast.classList.add("translate-x-full");
  }, 2000);
}

function updateStats() {
  totalTodos.textContent = todos.length;
  activeTodos.textContent = todos.filter((t) => !t.completed).length;
  completedTodos.textContent = todos.filter((t) => t.completed).length;

  clearCompleted.classList.toggle(
    "hidden",
    todos.filter((t) => t.completed).length === 0
  );
}

function renderTodos() {
  todoList.innerHTML = "";
  let filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  if (filteredTodos.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  } else {
    emptyState.classList.add("hidden");
  }

  filteredTodos.forEach((todo, index) => {
    const item = document.createElement("div");
    item.className =
      "todo-item bg-white rounded-lg shadow-md p-4 animate-slide-in";

    item.innerHTML = `
      <div class="flex items-center space-x-3">
        <button data-action="toggle" data-index="${index}"
          class="w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300
          ${todo.completed ? "bg-green-500 border-green-500 text-white" : ""}">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </button>
        <div class="flex-1 min-w-0">
          <p class="text-gray-800 ${todo.completed ? "line-through text-gray-400" : ""}">${todo.text}</p>
          <p class="text-xs text-gray-500 mt-1">Tạo lúc: ${todo.createdAt}</p>
        </div>
        <div class="flex items-center space-x-2">
          <button data-action="edit" data-index="${index}" class="p-2 text-gray-400 hover:text-blue-500 transition-colors duration-300" title="Chỉnh sửa">
            ✏️
          </button>
          <button data-action="delete" data-index="${index}" class="p-2 text-gray-400 hover:text-red-500 transition-colors duration-300" title="Xóa">
            🗑️
          </button>
        </div>
      </div>
    `;

    todoList.appendChild(item);
  });

  updateStats();
}

// CRUD Functions
function addTodo(text) {
  todos.push({
    text,
    completed: false,
    createdAt: new Date().toLocaleString(),
  });
  renderTodos();
  showToast("Đã thêm công việc!");
}

function toggleTodo(index) {
  todos[index].completed = !todos[index].completed;
  renderTodos();
  showToast("Cập nhật trạng thái!");
}

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
  showToast("Đã xóa công việc!");
}

function editTodo(index, newText) {
  todos[index].text = newText;
  renderTodos();
  showToast("Đã chỉnh sửa!");
}

// Event Listeners
todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (!text) return;
  addTodo(text);
  todoInput.value = "";
});

todoList.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const index = btn.dataset.index;
  const action = btn.dataset.action;

  if (action === "toggle") toggleTodo(index);
  if (action === "delete") deleteTodo(index);
  if (action === "edit") {
    editIndex = index;
    editInput.value = todos[index].text;
    editModal.classList.remove("hidden");
  }
});

editForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const newText = editInput.value.trim();
  if (!newText) return;
  editTodo(editIndex, newText);
  editModal.classList.add("hidden");
});

cancelEdit.addEventListener("click", () => {
  editModal.classList.add("hidden");
});

filterAll.addEventListener("click", () => {
  filter = "all";
  renderTodos();
});
filterActive.addEventListener("click", () => {
  filter = "active";
  renderTodos();
});
filterCompleted.addEventListener("click", () => {
  filter = "completed";
  renderTodos();
});

clearCompleted.addEventListener("click", () => {
  todos = todos.filter((t) => !t.completed);
  renderTodos();
  showToast("Đã xóa tất cả công việc hoàn thành!");
});

// Init
renderTodos();

