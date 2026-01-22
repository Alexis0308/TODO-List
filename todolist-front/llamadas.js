const form = document.getElementById("taskForm");
const table = document.getElementById("taskTable");

document.addEventListener("DOMContentLoaded", loadTasks);

async function loadTasks() {
  const res = await fetch("http://localhost:3000/task");
  const data = await res.json();
  const tasks = data.tareas;

  table.innerHTML = "";

  tasks.forEach(task => {
    const estadoClase = task.estado
      .toLowerCase()
      .replace(/\s+/g, "-");

    table.innerHTML += `
  <tr>
    <td>${task.id}</td>
    <td>${task.titulo}</td>
    <td>${task.descripcion}</td>
    <td>
      <select
        class="estado-select estado-${task.estado}"
        onchange="changeEstado(this, ${task.id})"
      >
        <option value="pendiente" ${task.estado === "pendiente" ? "selected" : ""}>Pendiente</option>
        <option value="en-proceso" ${task.estado === "en-proceso" ? "selected" : ""}>En proceso</option>
        <option value="completada" ${task.estado === "completada" ? "selected" : ""}>Completada</option>
      </select>
    </td>
    <td>
      <button onclick="deleteTask(${task.id})">🗑</button>
    </td>
  </tr>
`;
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const task = {
    titulo: document.getElementById("titulo").value,
    descripcion: document.getElementById("descripcion").value,
    estado: document.getElementById("estado").value
  };

  const res = await fetch("http://localhost:3000/task", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task)
  });

  if (res.ok) {
    form.reset();
    loadTasks();
  }
});

async function updateEstado(id, estado) {
  await fetch(`http://localhost:3000/task/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ estado })
  });
}

let taskToDelete = null;

function deleteTask(id) {
  taskToDelete = id;
  document.getElementById("modalEliminar").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modalEliminar").classList.add("hidden");
  taskToDelete = null;
}

async function confirmDelete() {
  if (!taskToDelete) return;

  await fetch(`http://localhost:3000/task/${taskToDelete}`, {
    method: "DELETE"
  });

  closeModal();
  loadTasks();
}

function changeEstado(select, id) {
  select.className = `estado-select estado-${select.value}`;
  updateEstado(id, select.value);
}