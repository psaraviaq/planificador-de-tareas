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

const obtenerTareaId = () => localStorage.getItem("tareaId");
const guardarTareaId = (id) => localStorage.setItem("tareaId", id);

function obtenerTareaActual() {
  const id = obtenerTareaId();
  const tareas = obtenerTareas();
  return tareas.find((t) => t.id === id) || {};
}

function obtenerFiltro() {
  return sessionStorage.getItem("filtro") || "todas";
}

function guardarFiltro(filtro) {
  return sessionStorage.setItem("filtro", filtro);
}

export { obtenerTareas, guardarTarea, editarTarea, eliminarTarea, guardarTareaId, obtenerTareaActual, obtenerFiltro, guardarFiltro };
