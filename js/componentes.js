async function cargarSeccionesPagina() {
  const header = await (await fetch("../components/header.html")).text();
  document.querySelector("main").insertAdjacentHTML("beforebegin", header);
}

export { cargarSeccionesPagina };
