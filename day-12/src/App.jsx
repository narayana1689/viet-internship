
import { useState, useEffect } from "react";
import "./App.css";

function App() {
    // Load tasks from Local Storage
    const [tasks, setTasks] = useState(() => {
        try {
            const savedTasks = localStorage.getItem("todo-tasks");
            return savedTasks ? JSON.parse(savedTasks) : [];
        } catch {
            return [];
        }
    });

    const [taskInput, setTaskInput] = useState("");
    const [filter, setFilter] = useState("all");

    // Save tasks whenever the list changes
    useEffect(() => {
        localStorage.setItem("todo-tasks", JSON.stringify(tasks));
    }, [tasks]);

    // Add a new task
    function addTask(event) {
        event.preventDefault();

        const trimmedTask = taskInput.trim();

        if (!trimmedTask) {
            return;
        }

        const newTask = {
            id: Date.now(),
            title: trimmedTask,
            completed: false
        };

        setTasks(previousTasks => [...previousTasks, newTask]);
        setTaskInput("");
    }

    // Complete or undo a task
    function toggleTask(id) {
        setTasks(previousTasks =>
            previousTasks.map(task =>
                task.id === id
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    }

    // Delete a task
    function deleteTask(id) {
        setTasks(previousTasks =>
            previousTasks.filter(task => task.id !== id)
        );
    }

    // Filter tasks
    const filteredTasks = tasks.filter(task => {
        if (filter === "active") {
            return !task.completed;
        }

        if (filter === "completed") {
            return task.completed;
        }

        return true;
    });

    const completedCount = tasks.filter(task => task.completed).length;
    const pendingCount = tasks.length - completedCount;

    return (
        <div className="app">
            <header className="header">
                <h1>My To-Do List</h1>
                <p>Organize your tasks and achieve your goals</p>
            </header>

            <main className="todo-container">

                <section className="summary">
                    <div className="summary-card">
                        <h3>{tasks.length}</h3>
                        <p>Total Tasks</p>
                    </div>

                    <div className="summary-card">
                        <h3>{pendingCount}</h3>
                        <p>Pending</p>
                    </div>

                    <div className="summary-card">
                        <h3>{completedCount}</h3>
                        <p>Completed</p>
                    </div>
                </section>

                <section className="todo-box">
                    <h2>Add a New Task</h2>

                    <form onSubmit={addTask} className="task-form">
                        <input
                            type="text"
                            placeholder="Enter your task..."
                            value={taskInput}
                            onChange={event =>
                                setTaskInput(event.target.value)
                            }
                        />

                        <button type="submit">Add Task</button>
                    </form>

                    <div className="filters">
                        <button
                            className={filter === "all" ? "selected" : ""}
                            onClick={() => setFilter("all")}
                        >
                            All
                        </button>

                        <button
                            className={filter === "active" ? "selected" : ""}
                            onClick={() => setFilter("active")}
                        >
                            Active
                        </button>

                        <button
                            className={filter === "completed" ? "selected" : ""}
                            onClick={() => setFilter("completed")}
                        >
                            Completed
                        </button>
                    </div>

                    <section className="task-list">
                        {filteredTasks.length === 0 ? (
                            <p className="empty-message">
                                No tasks found. Add a new task!
                            </p>
                        ) : (
                            filteredTasks.map(task => (
                                <div className="task-item" key={task.id}>
                                    <label className="task-label">
                                        <input
                                            type="checkbox"
                                            checked={task.completed}
                                            onChange={() =>
                                                toggleTask(task.id)
                                            }
                                        />

                                        <span
                                            className={
                                                task.completed
                                                    ? "completed"
                                                    : ""
                                            }
                                        >
                                            {task.title}
                                        </span>
                                    </label>

                                    <button
                                        className="delete-button"
                                        onClick={() =>
                                            deleteTask(task.id)
                                        }
                                    >
                                        Delete
                                    </button>
                                </div>
                            ))
                        )}
                    </section>
                </section>
            </main>

            <footer className="footer">
                <p>Built with React.js and Vite | Day 12 Internship Project</p>
            </footer>
        </div>
    );
}

export default App;
