let input = document.getElementById("inputTarefa");
let mensagem = document.querySelector("#mensagem");
let listaTarefa = document.querySelector(".list-group")

function adicionarTarefa() {
    let inputValue = input.value;
    if (inputValue.trim() == undefined || inputValue.trim() == null || inputValue.trim() == "") {
        mensagem.innerText = `Tarefa vazia!`;
        mensagem.classList.add("text-danger");
    } else {

        const tarefa = document.createElement("li");
        tarefa.innerText = `${inputValue}`;

        const checkBox = document.createElement("input");
        checkBox.setAttribute("type", "checkbox");
        checkBox.className = "form-check-input";

        const botaoExclusao = document.createElement("button");
        botaoExclusao.innerText = `Excluir tarefa`;
        botaoExclusao.className = "btn btn-danger m-2";

        tarefa.appendChild(checkBox);
        tarefa.appendChild(botaoExclusao);

        botaoExclusao.onclick = () => {
            tarefa.remove();
        };

        checkBox.addEventListener("change", () => {
            if (checkBox.checked) {
                tarefa.className="text-success";
            } else {
                tarefa.className="";
            }
        }
        );

        mensagem.innerText = `Tarefa adicionada com sucesso!`;
        mensagem.className = "text-success fw-bold";
        listaTarefa.appendChild(tarefa);

        input.value = "";
    }
}