import { obtenerTareas, editarTarea, eliminarTarea, guardarTareaId } from "./almacenamiento.js";
import { filtrarTareas } from "./filtrado.js";

async function renderizarTareas() {
  const contenedorTareas = document.getElementById("contenedor-tareas");
  const resumenTareas = document.getElementById("resumen-tareas");
  const tareas = filtrarTareas(obtenerTareas());

  if (tareas.length === 0) {
    const sinTareasUrl = new URL("../components/sin-tareas.html", import.meta.url);
    contenedorTareas.innerHTML = await (await fetch(sinTareasUrl)).text();

    resumenTareas.textContent = "0 tareas";
  } else {
    const tarjetaTareaUrl = new URL("../components/tarjeta-tarea.html", import.meta.url);
    const plantillaTarea = await (await fetch(tarjetaTareaUrl)).text();

    contenedorTareas.innerHTML = plantillaTarea.repeat(tareas.length);
    contenedorTareas.querySelectorAll("article").forEach((e, i) => asignarDatosTarea(e, tareas[i]));
    resumenTareas.textContent = `${tareas.length} tareas`;
  }
}

function asignarDatosTarea(contenedor, tarea) {
  contenedor.querySelector(".tarea-titulo").textContent = tarea.titulo;
  contenedor.querySelector(".tarea-categoria").textContent = tarea.categoria;

  const fecha = new Intl.DateTimeFormat("es-PE", { day: "numeric", month: "short" }).format(new Date(tarea.fecha));
  contenedor.querySelector(".tarea-fecha").textContent = fecha;

  const checkbox = contenedor.querySelector(".tarea-completada");
  checkbox.checked = tarea.completada;
  checkbox.addEventListener("change", (e) => {
    tarea.completada = e.currentTarget.checked;
    editarTarea(tarea);
    renderizarTareas();
  });

  contenedor.querySelector(".tarea-editar").addEventListener("click", (e) => guardarTareaId(tarea.id));
  contenedor.querySelector(".tarea-eliminar").addEventListener("click", (e) => {
    eliminarTarea(tarea.id);
    renderizarTareas();
  });
}

export { renderizarTareas };
