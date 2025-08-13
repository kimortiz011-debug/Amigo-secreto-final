// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];
function agregarAmigo() {
  const input = document.getElementById("amigo");
  const nombre = input.value.trim();

  // Validaciones
  if (nombre === "") {
    alert("Por favor, escribe un nombre.");
    return;
  }

  if (amigos.includes(nombre)) {
    alert("Este nombre ya fue agregado.");
    return;
  }

  amigos.push(nombre); // Guardamos el nombre en el array
  mostrarListaAmigos();
  input.value = ""; // Limpiamos el campo
}
function mostrarListaAmigos() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = ""; // Limpiar la lista antes de volver a mostrar

  amigos.forEach(nombre => {
    const li = document.createElement("li");
    li.textContent = nombre;
    lista.appendChild(li);
  });
}
function sortearAmigo() {
  if (amigos.length < 2) {
    alert("Debes agregar al menos dos personas para sortear.");
    return;
  }

  let copia = [...amigos];
  let resultados = {};

  for (let i = 0; i < amigos.length; i++) {
    const actual = amigos[i];
    const posibles = copia.filter(nombre => nombre !== actual);

    if (posibles.length === 0) {
      alert("Error en el sorteo. Volviendo a intentar...");
      return sortearAmigo(); // Reintenta si se quedó sin opciones válidas
    }

    const elegido = posibles[Math.floor(Math.random() * posibles.length)];
    resultados[actual] = elegido;
    copia = copia.filter(nombre => nombre !== elegido); // Eliminar para que no se repita
  }

  mostrarResultado(resultados);
}
function mostrarResultado(resultados) {
  const resultadoLista = document.getElementById("resultado");
  resultadoLista.innerHTML = ""; // Limpiar antes de mostrar

  for (let persona in resultados) {
    const li = document.createElement("li");
    li.textContent = `${persona} → ${resultados[persona]}`;
    resultadoLista.appendChild(li);
  }
}
