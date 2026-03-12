let input = document.getElementById('nome');
let mensagem = document.querySelector('#mensagem')

function exibirNome() {
    mensagem.innerText = input.value;
}