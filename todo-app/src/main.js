let todosListData = [
  { id: 1, name: "Chơi game", completed: false, date: "23/07/2025" },
  { id: 2, name: "Học javascript nâng cao", completed: true, date: "18/09/2025" },
  { id: 3, name: "Học react", completed: false, date: "19/09/2025" },
  { id: 4, name: "Học node js", completed: false, date: "19/09/2025" },
  { id: 5, name: "Học mongo db", completed: false, date: "19/09/2025" },
];

const listElement = document.getElementById("todoList");
const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoCountEl = document.getElementById("todoCount");
const emptyStateEl = document.getElementById("emptyState");
const clearCompletedBtn = document.getElementById("clearCompleted");
const filterBtns = document.querySelectorAll(".filter-btn");

let currentFilter = "all";

// Hàm render danh sách
function renderTodos() {
  let filteredTodos;
  if (currentFilter === "active") {
    filteredTodos = todosListData.filter(todo => !todo.completed);
  } else if (currentFilter === "completed") {
    filteredTodos = todosListData.filter(todo => todo.completed);
  } else {
    filteredTodos = todosListData;
  }

  if (filteredTodos.length === 0) {
    emptyStateEl.classList.remove("hidden");
  } else {
    emptyStateEl.classList.add("hidden");
  }

  listElement.innerHTML = filteredTodos.map(todo => `
        <div class="todo-item p-4 hover:bg-gray-50 fade-in ${todo.completed ? "completed" : ""}" data-id="${todo.id}">
            <div class="flex items-center gap-3">
                <button class="w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-200 ${todo.completed ? "bg-gray-400 border-gray-400" : "bg-green-500 border-green-500 text-white"} toggle-complete-btn" aria-label="Toggle hoàn thành">✓</button>
                <div class="flex-1">
                    <p class="text-gray-800 todo-name">${todo.name}</p>
                    <p class="text-xs text-gray-500 mt-1">${todo.date}</p>
                </div>
                <div class="flex gap-2">
                    <button class="p-2 text-blue-500 hover:bg-blue-100 rounded-lg transition-colors duration-200 edit-btn" aria-label="Chỉnh sửa">✏️</button>
                    <button class="p-2 text-red-500 hover:bg-red-100 rounded-lg transition-colors duration-200 delete-btn" aria-label="Xóa">🗑️</button>
                </div>
            </div>
        </div>
    `).join("");

  // Cập nhật số lượng
  todoCountEl.textContent = `${todosListData.length} công việc`;


  // Hiển thị nút xóa completed nếu có
  const hasCompleted = todosListData.some(todo => todo.completed);
  clearCompletedBtn.classList.toggle("hidden", !hasCompleted);

  attachTodoEvents();
}

// Gắn sự kiện cho các nút toggle, edit, delete
function attachTodoEvents() {
  document.querySelectorAll(".toggle-complete-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.closest(".todo-item").dataset.id);
      todosListData = todosListData.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo);
      renderTodos();
    });
  });

  document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.closest(".todo-item").dataset.id);
      todosListData = todosListData.filter(todo => todo.id !== id);
      renderTodos();
    });
  });

  document.querySelectorAll(".edit-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const todoItem = btn.closest(".todo-item");
      const id = parseInt(todoItem.dataset.id);
      const todo = todosListData.find(t => t.id === id);

      const newName = prompt("Chỉnh sửa công việc:", todo.name);
      if (newName !== null && newName.trim() !== "") {
        todosListData = todosListData.map(t => t.id === id ? { ...t, name: newName } : t);
        renderTodos();
      }
    });
  });
}

// Thêm todo mới
todoForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = todoInput.value.trim();
  if (!name) return;

  const newTodo = {
    id: Date.now(),
    name,
    completed: false,
    date: new Date().toLocaleDateString("vi-VN")
  };
  todosListData.push(newTodo);
  todoInput.value = "";
  renderTodos();
});

// Xóa tất cả completed
clearCompletedBtn.addEventListener("click", () => {
  todosListData = todosListData.filter(todo => !todo.completed);
  renderTodos();
});

// Filter
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("bg-blue-500", "text-white", "active"));
    filterBtns.forEach(b => b.classList.add("bg-gray-200", "text-gray-700"));
    btn.classList.add("bg-blue-500", "text-white", "active");

    currentFilter = btn.id === "filterAll" ? "all" : btn.id === "filterActive" ? "active" : "completed";
    renderTodos();
  });
});

// Lần đầu render
renderTodos();