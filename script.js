/**
 * CLASSE DE ENTIDADE (DATA)
 */
class Task {
    constructor(id, title, date) {
        this.id = id;
        this.title = title;
        this.date = date;
        this.completed = false;
    }
}

/**
 * CLASSE DE NEGÓCIO (CONTROLLER/SERVICE)
 */
class TaskManager {
    constructor() {
        this.storageKey = 'agenda_tasks';
        this.tasks = this.loadFromStorage();
    }

    loadFromStorage() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : [];
    }

    saveToStorage() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.tasks));
    }

    addTask(title, date) {
        if (!title || !date) return alert("Preencha todos os campos!");
        
        const newTask = new Task(Date.now(), title, date);
        this.tasks.push(newTask);
        this.saveToStorage();
        this.render();
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.saveToStorage();
        this.render();
    }

    clearAllData() {
        if (confirm("LGPD: Deseja apagar todos os seus dados permanentemente?")) {
            localStorage.removeItem(this.storageKey);
            this.tasks = [];
            this.render();
        }
    }

    render() {
        const listElement = document.getElementById('taskList');
        listElement.innerHTML = '';

        this.tasks.forEach(task => {
            const li = document.createElement('li');
            li.className = 'task-item';
            li.innerHTML = `
                <div>
                    <strong>${task.title}</strong><br>
                    <small>${task.date}</small>
                </div>
                <button onclick="manager.deleteTask(${task.id})" style="background: #e74c3c">Excluir</button>
            `;
            listElement.appendChild(li);
        });
    }
}

// Inicialização (Ponto de entrada)
const manager = new TaskManager();

// Event Listeners (Camada de Apresentação conectando com Negócio)
document.getElementById('addBtn').addEventListener('click', () => {
    const title = document.getElementById('taskTitle').value;
    const date = document.getElementById('taskDate').value;
    manager.addTask(title, date);
});

document.getElementById('clearData').addEventListener('click', () => {
    manager.clearAllData();
});

// Renderização inicial
manager.render();