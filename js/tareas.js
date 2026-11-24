import { guardarTarea } from "./almacenamiento.js";

document.getElementById("form-nueva-tarea").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validarCampos()) return;

  const id = crypto.randomUUID();
  const titulo = document.getElementById("tarea-titulo").value;
  const descripcion = document.getElementById("tarea-descripcion").value;
  const categoria = document.getElementById("tarea-categoria").value;
  const fecha = document.getElementById("tarea-fecha").value;
  guardarTarea({ id, titulo, descripcion, categoria, fecha });

  limpiarCampos();
});

function validarCampos() {
  const campoTitulo = document.getElementById("tarea-titulo");
  const campoFecha = document.getElementById("tarea-fecha");

  const esTituloValido = campoTitulo.value !== "";
  campoTitulo.classList.toggle("is-invalid", !esTituloValido);
  const esFechaValida = campoFecha.value !== "";
  campoFecha.classList.toggle("is-invalid", !esFechaValida);

  return esTituloValido && esFechaValida;
}

function limpiarCampos() {
  document.getElementById("tarea-titulo").value = "";
  document.getElementById("tarea-descripcion").value = "";
  document.getElementById("tarea-categoria").value = "";
  document.getElementById("tarea-fecha").value = "";
}
