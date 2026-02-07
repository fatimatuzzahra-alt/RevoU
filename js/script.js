const addBtn = document.getElementById('add-btn');
const todoInput = document.getElementById('todo-input');
const dateInput = document.getElementById('date-input');
const todoList = document.getElementById('todo-list');

addBtn.addEventListener('click', () => {
    if (todoInput.value === "") return alert("Isi tugas dulu!");
    
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${todoInput.value}</td>
        <td>${dateInput.value}</td>
        <td>Pending</td>
        <td><button onclick="this.parentElement.parentElement.remove()">Delete</button></td>
    `;
    todoList.appendChild(row);
    todoInput.value = "";
});

document.getElementById('delete-all-btn').addEventListener('click', () => {
    todoList.innerHTML = "";
});