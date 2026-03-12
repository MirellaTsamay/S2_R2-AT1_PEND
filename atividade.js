const inputTarefa = document.getElementById('inputTarefa');
const btnAdicionar = document.getElementById('btnAdicionar');
const listaTarefas = document.getElementById('listaTarefas');
const mensagem = document.getElementById('mensagem');

btnAdicionar.addEventListener('click', () => {
    const texto = inputTarefa.value.trim();

    if (texto === "") {
        mensagem.textContent = "tarefa vazia";

        mensagem.className = "text-danger fw-bold";
    } else {
        

        const novoItem = document.createElement('li');

        novoItem.className = "list-group-item d-flex justify-content-between align-items-center";

        novoItem.textContent = texto;


        
        const btnRemover = document.createElement('button');

        btnRemover.textContent = "remover";

        btnRemover.className = "btn btn-danger btn-sm";

        
        btnRemover.addEventListener('click', () => {
            novoItem.remove();
        });

     
        novoItem.appendChild(btnRemover);
        listaTarefas.appendChild(novoItem);

        inputTarefa.value = "";
        mensagem.textContent = "tarefa adicionada";
        mensagem.className = "text-success fw-bold";
    }
});