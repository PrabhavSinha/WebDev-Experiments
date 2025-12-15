const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const filterSelect = document.getElementById("filterSelect");
const loadTipsBtn = document.getElementById("loadTipsBtn");
const tipsContainer = document.getElementById("tips");

// Load from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = localStorage.getItem("filter") || "all";

filterSelect.value = filter;

// Save to localStorage
function saveData() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  localStorage.setItem("filter", filter);
}

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";

  let filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  filteredTasks.forEach((task, index) => {
    const div = document.createElement("div");
    div.className = `task ${task.completed ? "completed" : ""}`;

    div.innerHTML = `
      <span>${task.text}</span>
      <input type="checkbox" ${task.completed ? "checked" : ""}>
    `;

    div.querySelector("input").addEventListener("change", () => {
      tasks[index].completed = !tasks[index].completed;
      saveData();
      renderTasks();
    });

    taskList.appendChild(div);
  });
}

// Add task
addTaskBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({ text, completed: false });
  taskInput.value = "";
  saveData();
  renderTasks();
});

// Filter change
filterSelect.addEventListener("change", e => {
  filter = e.target.value;
  saveData();
  renderTasks();
});

// Fetch external data with error handling
async function loadTips() {
  tipsContainer.innerHTML = "Loading tips...";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=3");

    if (!response.ok) {
      throw new Error("Network response failed");
    }

    const data = await response.json();

    tipsContainer.innerHTML = "";
    data.forEach(tip => {
      const p = document.createElement("p");
      p.textContent = `• ${tip.title}`;
      tipsContainer.appendChild(p);
    });

  } catch (error) {
    tipsContainer.innerHTML = `<p id="error">Failed to load tips. Please try again.</p>`;
    console.error(error);
  }
}

loadTipsBtn.addEventListener("click", loadTips);

// Initial render
renderTasks();
