"use strict";
// Get HTML elements safely
function getElement(id) {
    const element = document.getElementById(id);
    if (!element) {
        throw new Error(`Element with id "${id}" was not found.`);
    }
    return element;
}
const todoForm = getElement("todoForm");
const taskInput = getElement("taskInput");
const taskList = getElement("taskList");
const taskCount = getElement("taskCount");
// Check whether saved data is a valid task
function isTask(value) {
    if (typeof value !== "object" || value === null) {
        return false;
    }
    const task = value;
    return (typeof task.id === "number" &&
        typeof task.text === "string" &&
        typeof task.completed === "boolean");
}
// Load tasks from Local Storage
function loadTasks() {
    const savedTasks = localStorage.getItem("typescriptTodoTasks");
    if (!savedTasks) {
        return [];
    }
    try {
        const parsed = JSON.parse(savedTasks);
        if (!Array.isArray(parsed)) {
            return [];
        }
        return parsed.filter(isTask);
    }
    catch {
        return [];
    }
}
let tasks = loadTasks();
// Save tasks
function saveTasks() {
    localStorage.setItem("typescriptTodoTasks", JSON.stringify(tasks));
}
// Display tasks
function displayTasks() {
    taskList.replaceChildren();
    tasks.forEach((task) => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = task.text;
        span.className = task.completed
            ? "task-text completed"
            : "task-text";
        const actions = document.createElement("div");
        actions.className = "task-actions";
        // Complete or undo button
        const completeButton = document.createElement("button");
        completeButton.type = "button";
        completeButton.textContent = task.completed ? "Undo" : "Done";
        completeButton.addEventListener("click", () => {
            task.completed = !task.completed;
            saveTasks();
            displayTasks();
        });
        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => {
            tasks = tasks.filter((item) => item.id !== task.id);
            saveTasks();
            displayTasks();
        });
        actions.append(completeButton, deleteButton);
        li.append(span, actions);
        taskList.appendChild(li);
    });
    const remaining = tasks.filter((task) => !task.completed).length;
    taskCount.textContent = `${remaining} tasks remaining`;
}
// Add a new task
todoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = taskInput.value.trim();
    if (text === "") {
        return;
    }
    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };
    tasks.push(newTask);
    saveTasks();
    displayTasks();
    taskInput.value = "";
});
// Initial display
displayTasks();
