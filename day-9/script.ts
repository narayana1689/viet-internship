
interface Task {
    id: number;
    text: string;
    completed: boolean;
}

// Get HTML elements safely
function getElement<T extends HTMLElement>(id: string): T {
    const element = document.getElementById(id);

    if (!element) {
        throw new Error(`Element with id "${id}" was not found.`);
    }

    return element as T;
}

const todoForm = getElement<HTMLFormElement>("todoForm");
const taskInput = getElement<HTMLInputElement>("taskInput");
const taskList = getElement<HTMLUListElement>("taskList");
const taskCount = getElement<HTMLParagraphElement>("taskCount");

// Check whether saved data is a valid task
function isTask(value: unknown): value is Task {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    const task = value as Record<string, unknown>;

    return (
        typeof task.id === "number" &&
        typeof task.text === "string" &&
        typeof task.completed === "boolean"
    );
}

// Load tasks from Local Storage
function loadTasks(): Task[] {
    const savedTasks = localStorage.getItem("typescriptTodoTasks");

    if (!savedTasks) {
        return [];
    }

    try {
        const parsed: unknown = JSON.parse(savedTasks);

        if (!Array.isArray(parsed)) {
            return [];
        }

        return parsed.filter(isTask);
    } catch {
        return [];
    }
}

let tasks: Task[] = loadTasks();

// Save tasks
function saveTasks(): void {
    localStorage.setItem(
        "typescriptTodoTasks",
        JSON.stringify(tasks)
    );
}

// Display tasks
function displayTasks(): void {
    taskList.replaceChildren();

    tasks.forEach((task: Task) => {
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
            tasks = tasks.filter((item: Task) => item.id !== task.id);
            saveTasks();
            displayTasks();
        });

        actions.append(completeButton, deleteButton);
        li.append(span, actions);
        taskList.appendChild(li);
    });

    const remaining = tasks.filter(
        (task: Task) => !task.completed
    ).length;

    taskCount.textContent = `${remaining} tasks remaining`;
}

// Add a new task
todoForm.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();

    const text = taskInput.value.trim();

    if (text === "") {
        return;
    }

    const newTask: Task = {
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
