// ARRAY DE TAREFAS
let tasks = [];

// TEMA ATUAL
let currentTheme = "light";

/* ALTERNAR TEMA */

function toggleTheme(){

currentTheme = currentTheme === "light" ? "dark" : "light";

document.documentElement.setAttribute("data-theme", currentTheme);

const btn = document.getElementById("themeBtn");

btn.textContent = currentTheme === "light" ? "🌙" : "☀️";

}

/* ADICIONAR TAREFA */

function addTask(){

const input = document.getElementById("taskInput");

const text = input.value.trim();

if(!text) return;

const task = {

id:Date.now(),
text:text,
done:false

};

tasks.push(task);

input.value="";

render();

}

/* ENTER PARA ADICIONAR */

function handleKey(event){

if(event.key === "Enter") addTask();

}

/* MARCAR COMO CONCLUÍDA */

function toggleTask(id){

const task = tasks.find(t => t.id === id);

if(task) task.done = !task.done;

render();

}

/* REMOVER TAREFA */

function deleteTask(id){

tasks = tasks.filter(t => t.id !== id);

render();

}

/* LIMPAR CONCLUÍDAS */

function clearDone(){

tasks = tasks.filter(t => !t.done);

render();

}

/* ATUALIZAR CONTADORES */

function updateStats(){

const done = tasks.filter(t => t.done).length;

const pending = tasks.length - done;

document.getElementById("pendingCount").textContent = pending;

document.getElementById("doneCount").textContent = done;

}

/* RENDERIZAR LISTA */

function render(){

const list = document.getElementById("taskList");

const emptyMsg = document.getElementById("emptyMsg");

list.querySelectorAll(".task-item").forEach(el => el.remove());

emptyMsg.style.display = tasks.length === 0 ? "block" : "none";

tasks.forEach(task => {

const li = document.createElement("li");

li.className = "task-item" + (task.done ? " done" : "");

li.innerHTML = `

<input
type="checkbox"
class="task-check"
${task.done ? "checked" : ""}
onchange="toggleTask(${task.id})"
/>

<span class="task-text">${task.text}</span>

<button class="delete-btn" onclick="deleteTask(${task.id})">✕</button>

`;

list.appendChild(li);

});

updateStats();

}

/* INICIALIZAÇÃO */

render();