import { editarTarea, obtenerTareaActual } from "./almacenamiento.js";
import { cargarSeccionesPagina } from "./componentes.js";

document.addEventListener("DOMContentLoaded", (e) => {
  cargarSeccionesPagina();
  llenarForm();
});

function llenarForm() {
  const tarea = obtenerTareaActual();
  document.getElementById("editar-titulo").value = tarea.titulo;
  document.getElementById("editar-descripcion").value = tarea.descripcion;
  document.getElementById("editar-fecha").value = tarea.fecha.replaceAll("/", "-");
  document.getElementById("editar-categoria").value = tarea.categoria;
}

document.getElementById("form-editar-tarea").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validarCampos()) return;

  const tarea = obtenerTareaActual();
  tarea.titulo = document.getElementById("editar-titulo").value;
  tarea.descripcion = document.getElementById("editar-descripcion").value;
  tarea.fecha = document.getElementById("editar-fecha").value.replaceAll("-", "/");
  tarea.categoria = document.getElementById("editar-categoria").value;

  editarTarea(tarea);
  window.location.href = "../index.html";
});

function validarCampos() {
  const campoTitulo = document.getElementById("editar-titulo");
  const campoFecha = document.getElementById("editar-fecha");

  const esTituloValido = campoTitulo.value !== "";
  campoTitulo.classList.toggle("is-invalid", !esTituloValido);
  const esFechaValida = campoFecha.value !== "";
  campoFecha.classList.toggle("is-invalid", !esFechaValida);

  return esTituloValido && esFechaValida;
}
