import { guardarFiltro, obtenerFiltro } from "./almacenamiento.js";
import { renderizarTareas } from "./lista.js";

function filtrarTareas(tareas) {
  const filtro = obtenerFiltro();

  if (filtro === "pendientes") {
    tareas = tareas.filter((t) => !t.completada);
  } else if (filtro === "completadas") {
    tareas = tareas.filter((t) => t.completada);
  }

  return tareas;
}

document.getElementById("tab-todas").addEventListener("click", (e) => {
  guardarFiltro("todas");
  renderizarTareas();
});

document.getElementById("tab-pendientes").addEventListener("click", (e) => {
  guardarFiltro("pendientes");
  renderizarTareas();
});

document.getElementById("tab-completadas").addEventListener("click", (e) => {
  guardarFiltro("completadas");
  renderizarTareas();
});

export { filtrarTareas };
