// Select DOM elements
const taskForm = document.querySelector('#taskForm');
const taskInput = document.querySelector('#taskInput');
const taskList = document.querySelector('#taskList');

// Initialize tasks from localStorage or empty array
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// --- CREATE & UPDATE ---
taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const taskText = taskInput.value;

    const newTask = {
        id: Date.now(), // Unique ID using timestamp
        text: taskText
    };

    tasks.push(newTask);
    saveAndRender();
    taskForm.reset();
});

// --- READ ---
function renderTasks() {
    taskList.innerHTML = ''; // Clear current list

    tasks.forEach((task) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${task.text}</span>
            <div>
                <button onclick="editTask(${task.id})">Edit</button>
                <button onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

// --- DELETE ---
const deleteTask = (id) => {
    tasks = tasks.filter(task => task.id !== id);
    saveAndRender();
};

// --- UPDATE (Simple Prompt Version) ---
const editTask = (id) => {
    const newTaskText = prompt("Edit your task:");
    if (newTaskText) {
        tasks = tasks.map(task => 
            task.id === id ? { ...task, text: newTaskText } : task
        );
        saveAndRender();
    }
};

// Helper: Save to LocalStorage and update UI
function saveAndRender() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

// Initial Render
renderTasks();