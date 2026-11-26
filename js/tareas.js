import { obtenerTareas, guardarTarea, editarTarea, eliminarTarea, guardarTareaId } from "./almacenamiento.js";

document.addEventListener("DOMContentLoaded", () => {
  cargarSeccionesPagina();
  renderizarTareas();
});

document.getElementById("form-nueva-tarea").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validarCampos()) return;

  const id = crypto.randomUUID();
  const titulo = document.getElementById("form-titulo").value;
  const descripcion = document.getElementById("form-descripcion").value;
  const categoria = document.getElementById("form-categoria").value;
  const fecha = document.getElementById("form-fecha").value.replaceAll("-", "/");
  const completada = false;
  guardarTarea({ id, titulo, descripcion, categoria, fecha, completada });

  limpiarCampos();
  renderizarTareas();
});

function validarCampos() {
  const campoTitulo = document.getElementById("form-titulo");
  const campoFecha = document.getElementById("form-fecha");

  const esTituloValido = campoTitulo.value !== "";
  campoTitulo.classList.toggle("is-invalid", !esTituloValido);
  const esFechaValida = campoFecha.value !== "";
  campoFecha.classList.toggle("is-invalid", !esFechaValida);

  return esTituloValido && esFechaValida;
}

function limpiarCampos() {
  document.getElementById("form-titulo").value = "";
  document.getElementById("form-descripcion").value = "";
  document.getElementById("form-categoria").value = "";
  document.getElementById("form-fecha").value = "";
}

async function renderizarTareas() {
  const contenedorTareas = document.getElementById("contenedor-tareas");
  const resumenTareas = document.getElementById("resumen-tareas");
  const tareas = obtenerTareas();

  if (tareas.length === 0) {
    contenedorTareas.innerHTML = await (await fetch("../components/sin-tareas.html")).text();
    resumenTareas.textContent = "0 tareas";
  } else {
    const plantillaTarea = await (await fetch("../components/tarjeta-tarea.html")).text();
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
  });

  contenedor.querySelector(".tarea-editar").addEventListener("click", (e) => guardarTareaId(tarea.id));
  contenedor.querySelector(".tarea-eliminar").addEventListener("click", (e) => {
    eliminarTarea(tarea.id);
    renderizarTareas();
  });
}

async function cargarSeccionesPagina() {
  const header = await (await fetch("../components/header.html")).text();
  document.querySelector("main").insertAdjacentHTML("beforebegin", header);
}
