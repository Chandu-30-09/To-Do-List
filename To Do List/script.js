const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const taskCount = document.getElementById("task-count");
const taskDate = document.getElementById("task-date");
const taskProgressBar = document.getElementById("task-progress-bar");

let currentPriority = 'low';
let currentFilter = 'all';
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function updateTaskCount() {
    const count = tasks.filter(task => !task.checked).length;
    taskCount.textContent = `${count} ${count === 1 ? 'task' : 'tasks'} remaining`;
    updateProgressBar();
}

function updateProgressBar() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.checked).length;
    const progress = totalTasks ? (completedTasks / totalTasks) * 100 : 0;
    taskProgressBar.style.width = progress + "%";
}

function addTask() {
    const taskText = inputBox.value.trim();
    const dueDate = taskDate.value;

    if (!taskText) return;

    const task = {
        text: taskText,
        checked: false,
        dueDate: dueDate,
        id: Date.now(),
        priority: currentPriority
    };

    tasks.push(task);
    saveData();
    renderTasks();
    updateTaskCount();
    inputBox.value = '';
    taskDate.value = '';
    inputBox.focus();
}

function renderTasks() {
    listContainer.innerHTML = '';
    tasks.forEach(task => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${task.text} <span onclick="removeTask(${task.id})">×</span><br>
            <small>Due Date: ${task.dueDate || 'No date set'}</small>
        `;
        li.classList.add(task.priority + '-priority');
        if (task.checked) li.classList.add('checked');
        li.onclick = () => toggleTaskStatus(task.id);
        listContainer.appendChild(li);
    });
    updateProgressBar();
}

function toggleTaskStatus(taskId) {
    const task = tasks.find(task => task.id === taskId);
    task.checked = !task.checked;
    saveData();
    renderTasks();
    updateTaskCount();
}

function removeTask(taskId) {
    tasks = tasks.filter(task => task.id !== taskId);
    saveData();
    renderTasks();
    updateTaskCount();
}

function saveData() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function togglePriority() {
    if (currentPriority === 'low') {
        currentPriority = 'medium';
        document.getElementById("priority-btn").textContent = "Medium Priority";
    } else if (currentPriority === 'medium') {
        currentPriority = 'high';
        document.getElementById("priority-btn").textContent = "High Priority";
    } else {
        currentPriority = 'low';
        document.getElementById("priority-btn").textContent = "Low Priority";
    }
}

function toggleFilter() {
    if (currentFilter === 'all') {
        currentFilter = 'active';
        document.getElementById("filter-btn").textContent = "Active";
        filterTasks();
    } else if (currentFilter === 'active') {
        currentFilter = 'completed';
        document.getElementById("filter-btn").textContent = "Completed";
        filterTasks();
    } else {
        currentFilter = 'all';
        document.getElementById("filter-btn").textContent = "All";
        filterTasks();
    }
}

function filterTasks() {
    const tasks = listContainer.children;
    for (let task of tasks) {
        if (currentFilter === 'all') {
            task.style.display = 'flex';
        } else if (currentFilter === 'active' && task.classList.contains('checked')) {
            task.style.display = 'none';
        } else if (currentFilter === 'completed' && !task.classList.contains('checked')) {
            task.style.display = 'none';
        } else {
            task.style.display = 'flex';
        }
    }
}

inputBox.addEventListener("keypress", function(e) {
    if (e.key === "Enter") addTask();
});

renderTasks();
updateTaskCount();