import { renderizarTareas } from "./lista.js";

let filtroActual = "todas";

function filtrarTareas(tareas) {
  if (filtroActual === "pendientes") {
    tareas = tareas.filter((t) => !t.completada);
  } else if (filtroActual === "completadas") {
    tareas = tareas.filter((t) => t.completada);
  }

  return tareas;
}

document.getElementById("tab-todas").addEventListener("click", (e) => {
  filtroActual = "todas";
  renderizarTareas();
});

document.getElementById("tab-pendientes").addEventListener("click", (e) => {
  filtroActual = "pendientes";
  renderizarTareas();
});

document.getElementById("tab-completadas").addEventListener("click", (e) => {
  filtroActual = "completadas";
  renderizarTareas();
});

export { filtrarTareas };
