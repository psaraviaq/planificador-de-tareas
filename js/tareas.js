import { guardarTarea, obtenerTareas } from "./almacenamiento.js";

document.addEventListener("DOMContentLoaded", () => renderizarTareas());

document.getElementById("form-nueva-tarea").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validarCampos()) return;

  const id = crypto.randomUUID();
  const titulo = document.getElementById("form-titulo").value;
  const descripcion = document.getElementById("form-descripcion").value;
  const categoria = document.getElementById("form-categoria").value;
  const fecha = document.getElementById("form-fecha").value;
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
  const tareas = obtenerTareas();

  if (tareas.length === 0) {
    document.getElementById("contenedor-tareas").innerHTML = await (await fetch("../components/sin-tareas.html")).text();
    document.getElementById("resumen-tareas").textContent = "0 tareas";
  } else {
    document.getElementById("contenedor-tareas").innerHTML = "";
    document.getElementById("resumen-tareas").textContent = `${tareas.length} tareas`;
  }
}
