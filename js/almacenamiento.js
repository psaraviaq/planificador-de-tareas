function obtenerTareas() {
  return JSON.parse(localStorage.getItem("tareas")) || [];
}

function guardarTareas(tareas) {
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

function guardarTarea(tarea) {
  const tareas = obtenerTareas();
  tareas.push(tarea);
  guardarTareas(tareas);
}

function editarTarea(tarea) {
  const tareas = obtenerTareas();
  const indice = tareas.findIndex((t) => t.id === tarea.id);

  if (indice === -1) return;
  tareas[indice] = tarea;
  guardarTareas(tareas);
}

function eliminarTarea(id) {
  let tareas = obtenerTareas();
  tareas = tareas.filter((t) => t.id !== id);
  guardarTareas(tareas);
}

const guardarTareaId = (id) => localStorage.setItem("tareaId", id);

export { obtenerTareas, guardarTarea, editarTarea, eliminarTarea, guardarTareaId };
