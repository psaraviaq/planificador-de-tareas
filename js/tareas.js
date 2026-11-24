import { guardarTarea } from "./almacenamiento.js";

document.getElementById("form-nueva-tarea").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = crypto.randomUUID();
  const titulo = document.getElementById("tarea-titulo").value;
  const descripcion = document.getElementById("tarea-descripcion").value;
  const categoria = document.getElementById("tarea-categoria").value;
  const fecha = document.getElementById("tarea-fecha").value;
  guardarTarea({ id, titulo, descripcion, categoria, fecha });
});
