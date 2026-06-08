// ===============================
// TO-DO LIST APP (app.js)
// ===============================

// State
let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

// DOM Elements
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const filterButtons = document.querySelectorAll(".filter-btn");

// Save to Local Storage
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

// Render Tasks
function renderTodos() {
    list.innerHTML = "";

    let filteredTodos = todos;

    switch (currentFilter) {
        case "active":
            filteredTodos = todos.filter(todo => !todo.completed);
            break;

        case "completed":
            filteredTodos = todos.filter(todo => todo.completed);
            break;

        default:
            filteredTodos = todos;
    }

    if (filteredTodos.length === 0) {
        list.innerHTML = "<li>No tasks found.</li>";
        return;
    }

    filteredTodos.forEach(todo => {
        const li = document.createElement("li");

        if (todo.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span class="task-text">${todo.text}</span>

            <div class="actions">
                <button data-action="toggle" data-id="${todo.id}">
                    ${todo.completed ? "Undo" : "Done"}
                </button>

                <button data-action="edit" data-id="${todo.id}">
                    Edit
                </button>

                <button data-action="delete" data-id="${todo.id}">
                    Delete
                </button>
            </div>
        `;

        list.appendChild(li);
    });
}

// Create Task
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const text = input.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(newTodo);

    saveTodos();
    renderTodos();

    input.value = "";
});

// Event Delegation for Edit/Delete/Toggle
list.addEventListener("click", function (e) {
    const action = e.target.dataset.action;
    const id = Number(e.target.dataset.id);

    if (!action) return;

    // Delete
    if (action === "delete") {
        todos = todos.filter(todo => todo.id !== id);

        saveTodos();
        renderTodos();
    }

    // Toggle Complete
    if (action === "toggle") {
        todos = todos.map(todo => {
            if (todo.id === id) {
                return {
                    ...todo,
                    completed: !todo.completed
                };
            }
            return todo;
        });

        saveTodos();
        renderTodos();
    }

    // Edit
    if (action === "edit") {
        const todo = todos.find(todo => todo.id === id);

        const updatedText = prompt(
            "Edit your task:",
            todo.text
        );

        if (
            updatedText !== null &&
            updatedText.trim() !== ""
        ) {
            todo.text = updatedText.trim();

            saveTodos();
            renderTodos();
        }
    }
});

// Filter Tasks
filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTodos();
    });
});

// Initial Render
renderTodos();