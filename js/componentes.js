async function cargarSeccionesPagina() {
  const headerUrl = new URL("../components/header.html", import.meta.url);
  const header = await (await fetch(headerUrl)).text();

  document.querySelector("main").insertAdjacentHTML("beforebegin", header);
}

export { cargarSeccionesPagina };
