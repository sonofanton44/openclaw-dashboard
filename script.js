// Load data from localStorage
function loadData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

// Save data to localStorage
function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Render list
function renderList(container, items, type) {
    container.innerHTML = '';
    items.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = `${type}-item`;
        if (type === 'task') {
            div.innerHTML = `<span>${item.desc} (Priority: ${item.priority})</span>`;
        } else if (type === 'suggestion') {
            div.innerHTML = `<span>${item.desc}</span>`;
        } else if (type === 'research') {
            div.innerHTML = `<span>${item.topic}: ${item.notes}</span>`;
        }
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.onclick = () => deleteItem(type, index);
        div.appendChild(deleteBtn);
        container.appendChild(div);
    });
}

// Delete item
function deleteItem(type, index) {
    const items = loadData(type);
    items.splice(index, 1);
    saveData(type, items);
    renderList(document.getElementById(`${type}-list`), items, type);
}

// Tasks
const taskForm = document.getElementById('task-form');
const taskList = document.getElementById('task-list');
let tasks = loadData('tasks');
renderList(taskList, tasks, 'task');

taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const desc = document.getElementById('task-desc').value;
    const priority = document.getElementById('task-priority').value;
    tasks.push({ desc, priority });
    saveData('tasks', tasks);
    renderList(taskList, tasks, 'task');
    taskForm.reset();
});

// Suggestions
const suggestionForm = document.getElementById('suggestion-form');
const suggestionList = document.getElementById('suggestion-list');
let suggestions = loadData('suggestions');
renderList(suggestionList, suggestions, 'suggestion');

suggestionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const desc = document.getElementById('suggestion-desc').value;
    suggestions.push({ desc });
    saveData('suggestions', suggestions);
    renderList(suggestionList, suggestions, 'suggestion');
    suggestionForm.reset();
});

// Market Research
const researchForm = document.getElementById('research-form');
const researchList = document.getElementById('research-list');
let research = loadData('research');
renderList(researchList, research, 'research');

researchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const topic = document.getElementById('research-topic').value;
    const notes = document.getElementById('research-notes').value;
    research.push({ topic, notes });
    saveData('research', research);
    renderList(researchList, research, 'research');
    researchForm.reset();
});

// Sub-agents and News are placeholders for now
// For sub-agents, we can add API calls later
// For news, integrate RSS or search