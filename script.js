let tasks = JSON.parse(localStorage.getItem('ghibli_tasks')) || [];

document.querySelectorAll('.nav-item').forEach(link => {
    link.onclick = (e) => {
        e.preventDefault();
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.getElementById(link.dataset.page).classList.add('active');
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        link.classList.add('active');
    };
});

const modal = document.getElementById('task-modal');
document.getElementById('open-modal-btn').onclick = () => modal.style.display = 'flex';
document.getElementById('close-modal').onclick = () => modal.style.display = 'none';

document.getElementById('save-task').onclick = () => {
    const title = document.getElementById('task-title').value;
    const date = document.getElementById('task-date').value;
    const priority = document.getElementById('task-priority').value;
    if (!title) return alert("Write your task, spirit!");
    
    tasks.push({ id: Date.now(), title, date, priority, completed: false });
    saveAndRender();
    modal.style.display = 'none';
};

function saveAndRender() {
    localStorage.setItem('ghibli_tasks', JSON.stringify(tasks));
    const list = document.getElementById('todo-list-body');
    list.innerHTML = tasks.map(t => `
        <div class="table-row">
            <input type="checkbox" ${t.completed ? 'checked' : ''} onchange="toggle(${t.id})">
            <div style="color:#999">${t.date || '-'}</div>
            <div style="${t.completed ? 'text-decoration:line-through; opacity:0.5' : ''}">${t.title}</div>
            <div style="font-weight:bold; color:var(--leaf)">${t.priority}</div>
            <button onclick="del(${t.id})" style="border:none; background:none; cursor:pointer">🗑️</button>
        </div>
    `).join('');
    renderCal();
}

function renderCal() {
    const grid = document.getElementById('calendar-grid');
    grid.innerHTML = '';
    for(let i=1; i<=31; i++) {
        const has = tasks.some(t => t.date && t.date.endsWith(i<10?'0'+i:i));
        grid.innerHTML += `<div class="cal-cell ${has?'has-task':''}">${i}</div>`;
    }
}

window.toggle = (id) => {
    tasks = tasks.map(t => t.id === id ? {...t, completed: !t.completed} : t);
    saveAndRender();
};

window.del = (id) => {
    tasks = tasks.filter(t => t.id !== id);
    saveAndRender();
};

saveAndRender();