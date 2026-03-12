let lista = document.querySelector("#lista");
let button = document.getElementById("btnAdd");
let nome = document.getElementById("nome");
let i = 0;
let itens = [];

button.addEventListener("click", () => {
    itens.push(`Item ${i + 1}`);
    lista.innerHTML += `<li>${nome.value+ ` nome ${[i]}`}</li>`;
    i++;
});