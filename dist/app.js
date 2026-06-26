"use strict";
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
let draggedIndex = null;
let touchDraggedIndex = null;
renderTasks();
addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a task");
        return;
    }
    const newTask = {
        text: taskText,
        completed: false
    };
    tasks.push(newTask);
    saveTasks();
    renderTasks();
    taskInput.value = "";
}
function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.classList.add("draggable");
        li.draggable = true;
        li.dataset.index = index.toString();
        const taskText = document.createElement("span");
        taskText.classList.add("task-text");
        taskText.textContent =
            task.text;
        if (task.completed) {
            taskText.classList.add("completed");
        }
        const actions = document.createElement("div");
        actions.classList.add("actions");
        const completeBtn = document.createElement("button");
        completeBtn.textContent =
            task.completed
                ? "Completed ✅"
                : "Complete";
        completeBtn.addEventListener("click", (event) => {
            event.stopPropagation();
            if (!tasks[index].completed) {
                tasks[index].completed = true;
                saveTasks();
                renderTasks();
            }
        });
        const undoBtn = document.createElement("button");
        undoBtn.classList.add("undo-btn");
        undoBtn.textContent = "Undo";
        undoBtn.style.display = task.completed
            ? "inline-block"
            : "none";
        undoBtn.addEventListener("click", (event) => {
            event.stopPropagation();
            tasks[index].completed = false;
            saveTasks();
            renderTasks();
        });
        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete-btn");
        deleteBtn.textContent =
            "Delete";
        deleteBtn.addEventListener("click", (event) => {
            event.stopPropagation();
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });
        actions.appendChild(completeBtn);
        actions.appendChild(undoBtn);
        actions.appendChild(deleteBtn);
        li.appendChild(taskText);
        li.appendChild(actions);
        setupDragEvents(li);
        taskList.appendChild(li);
    });
    updateStats();
}
function setupDragEvents(li) {
    li.addEventListener("dragstart", () => {
        draggedIndex = Number(li.dataset.index);
        li.classList.add("dragging");
    });
    li.addEventListener("dragend", () => {
        li.classList.remove("dragging");
        draggedIndex = null;
        saveTasks();
    });
    li.addEventListener("dragover", (event) => {
        event.preventDefault();
        li.classList.add("drag-over");
    });
    li.addEventListener("dragleave", () => {
        li.classList.remove("drag-over");
    });
    li.addEventListener("drop", () => {
        li.classList.remove("drag-over");
        const targetIndex = Number(li.dataset.index);
        if (draggedIndex === null ||
            draggedIndex === targetIndex) {
            return;
        }
        moveTask(draggedIndex, targetIndex);
    });
    setupTouchEvents(li);
}
function moveTask(fromIndex, toIndex) {
    if (fromIndex < 0 ||
        toIndex < 0 ||
        fromIndex >= tasks.length ||
        toIndex >= tasks.length) {
        return;
    }
    const movedTask = tasks.splice(fromIndex, 1)[0];
    tasks.splice(toIndex, 0, movedTask);
    saveTasks();
    renderTasks();
}
function setupTouchEvents(li) {
    li.addEventListener("touchstart", () => {
        touchDraggedIndex = Number(li.dataset.index);
    });
    li.addEventListener("touchend", () => {
        const targetIndex = Number(li.dataset.index);
        if (touchDraggedIndex === null ||
            touchDraggedIndex === targetIndex) {
            return;
        }
        moveTask(touchDraggedIndex, targetIndex);
        touchDraggedIndex = null;
    });
}
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function updateStats() {
    const totalTasks = document.getElementById("totalTasks");
    const completedTasks = document.getElementById("completedTasks");
    totalTasks.textContent = tasks.length.toString();
    completedTasks.textContent = tasks.filter(task => task.completed).length.toString();
}
//# sourceMappingURL=app.js.map