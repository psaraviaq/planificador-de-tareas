import { guardarTarea } from "./almacenamiento.js";
import { renderizarTareas } from "./lista.js";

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

async function cargarSeccionesPagina() {
  const header = await (await fetch("../components/header.html")).text();
  document.querySelector("main").insertAdjacentHTML("beforebegin", header);
}
