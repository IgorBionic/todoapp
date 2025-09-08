const addButton = document.getElementById('addBtn'); 
const todoInput = document.getElementById('todoInput'); 
const todoList = document.getElementById('todoList'); 

function addTask() {
    const todo = todoInput.value.trim();
    if (todo) {
        createTaskElement(todo);
        todoInput.value = '';
    } else {
        alert('Du hast keine Aufgabe eingegeben!');
    }
}

function createTaskElement(todo) {
    const li = document.createElement('li');
    const span = document.createElement('span'); 
    span.textContent = todo; 
    li.appendChild(span); 

    const deleteBtn = document.createElement('button'); 
    deleteBtn.textContent = 'Löschen'; 
    deleteBtn.addEventListener('click', () => { 
        todoList.removeChild(li); 
        saveTasks(); 
    });

    li.appendChild(deleteBtn); 
    todoList.appendChild(li); 

    saveTasks(); 
}

function saveTasks() {
    const tasks = [];
    document.querySelectorAll('#todoList li span').forEach(span => {
        tasks.push(span.textContent);
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.forEach(task => createTaskElement(task));
}

// EventListener setzen
addButton.addEventListener('click', addTask);
todoInput.addEventListener('keypress', e => {
    if (e.key === 'Enter') addTask();
});

// Aufgaben laden
loadTasks();
