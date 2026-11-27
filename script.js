
// =====================================
// TASKFLOW - DAILY PRODUCTIVITY APP
// =====================================

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const listCount = document.getElementById("listCount");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const emptyState = document.getElementById("emptyState");
const currentDate = document.getElementById("currentDate");

// Load saved tasks from LocalStorage
let tasks = [];

try {
    const savedTasks = localStorage.getItem("taskflow_tasks");
    const parsedTasks = savedTasks ? JSON.parse(savedTasks) : [];

    tasks = Array.isArray(parsedTasks)
        ? parsedTasks.filter(task =>
            task &&
            typeof task.id === "string" &&
            typeof task.text === "string" &&
            typeof task.completed === "boolean"
        )
        : [];
} catch (error) {
    console.error("Unable to load saved tasks:", error);
    tasks = [];
}

// Display current date
function displayDate() {
    const today = new Date();

    currentDate.textContent = today.toLocaleDateString("en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

// Save tasks to LocalStorage
function saveTasks() {
    localStorage.setItem("taskflow_tasks", JSON.stringify(tasks));
}

// Add a new task
function addTask(taskText) {
    const newTask = {
        id: crypto.randomUUID(),
        text: taskText,
        completed: false
    };

    tasks.unshift(newTask);

    saveTasks();
    renderTasks();
}

// Edit an existing task
function editTask(taskId) {
    const task = tasks.find(item => item.id === taskId);

    if (!task) return;

    const updatedText = prompt("Edit your task:", task.text);

    if (updatedText === null) return;

    const trimmedText = updatedText.trim();

    if (!trimmedText) {
        alert("Task cannot be empty!");
        return;
    }

    task.text = trimmedText;

    saveTasks();
    renderTasks();
}

// Delete a task
function deleteTask(taskId) {
    const confirmed = confirm("Are you sure you want to delete this task?");

    if (!confirmed) return;

    tasks = tasks.filter(item => item.id !== taskId);

    saveTasks();
    renderTasks();
}

// Toggle task completion
function toggleTask(taskId) {
    const task = tasks.find(item => item.id === taskId);

    if (!task) return;

    task.completed = !task.completed;

    saveTasks();
    renderTasks();
}

// Update progress information
function updateProgress() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;

    const percentage = totalTasks === 0
        ? 0
        : Math.round((completedTasks / totalTasks) * 100);

    taskCount.textContent = totalTasks;
    listCount.textContent = `${totalTasks} ${totalTasks === 1 ? "item" : "items"}`;

    progressText.textContent = `${percentage}% completed`;
    progressFill.style.width = `${percentage}%`;
}

// Display tasks on screen
function renderTasks() {
    taskList.innerHTML = "";

    emptyState.style.display = tasks.length === 0 ? "block" : "none";

    tasks.forEach(task => {
        const taskItem = document.createElement("div");

        taskItem.className = task.completed
            ? "task-item completed"
            : "task-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-check";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Mark task as completed");

        checkbox.addEventListener("change", () => {
            toggleTask(task.id);
        });

        const taskName = document.createElement("span");
        taskName.className = "task-name";
        taskName.textContent = task.text;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {
            editTask(task.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        actions.append(editButton, deleteButton);
        taskItem.append(checkbox, taskName, actions);

        taskList.appendChild(taskItem);
    });

    updateProgress();
}

// Handle new task submission
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (!taskText) {
        alert("Please enter a task!");
        return;
    }

    addTask(taskText);

    taskInput.value = "";
    taskInput.focus();
});

// Initialize application
displayDate();
renderTasks();

console.log("TASKFLOW — Daily Productivity App initialized successfully.");
