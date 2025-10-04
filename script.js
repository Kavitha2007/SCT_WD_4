function showTaskPage() {
  document.getElementById("welcomePage").style.display = "none";
  document.getElementById("taskPage").style.display = "flex";
  showQuote();
}

function backToWelcome() {
  document.getElementById("taskPage").style.display = "none";
  document.getElementById("welcomePage").style.display = "flex";
}

const quotes = [
  "🚀 Small steps lead to big results.",
  "⏳ Time is precious, use it wisely.",
  "🔥 Your goals are closer than you think."
];

function showQuote() {
  document.getElementById("quote").innerText = quotes[Math.floor(Math.random() * quotes.length)];
}

let tasks = [];

function addTask() {
  const title = document.getElementById("taskTitle").value.trim();
  const date = document.getElementById("taskDate").value;
  const time = document.getElementById("taskTime").value;

  if (!title) {
    alert("Please enter a task.");
    return;
  }

  const task = {
    id: Date.now(),
    title: title,
    date: date,
    time: time,
    completed: false
  };

  tasks.push(task);
  renderTasks();
  clearForm();
}

function clearForm() {
  document.getElementById("taskTitle").value = "";
  document.getElementById("taskDate").value = "";
  document.getElementById("taskTime").value = "";
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    li.innerHTML = `
      <span>${task.title} ${task.date ? "- " + task.date : ""} ${task.time ? "- " + task.time : ""}</span>
      <div class="task-actions">
        <button onclick="editTask(${task.id})">✏</button>
        <button onclick="toggleComplete(${task.id})">${task.completed ? "↩" : "✔"}</button>
        <button onclick="deleteTask(${task.id})">🗑</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function editTask(id) {
  const task = tasks.find(t => t.id === id);
  const newTitle = prompt("Edit task title:", task.title);
  if (newTitle !== null && newTitle.trim() !== "") {
    task.title = newTitle.trim();
    renderTasks();
  }
}

function toggleComplete(id) {
  const task = tasks.find(t => t.id === id);
  task.completed = !task.completed;
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
}









