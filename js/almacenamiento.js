function guardarTarea(tarea) {
  const tareas = JSON.parse(localStorage.getItem("tareas")) || [];
  tareas.push(tarea);
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

function obtenerTareas() {
  return JSON.parse(localStorage.getItem("tareas")) || [];
}

export { guardarTarea, obtenerTareas };
