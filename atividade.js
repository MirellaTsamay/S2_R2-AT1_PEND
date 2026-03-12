const inputTarefa = document.getElementById('inputTarefa');
const btnAdicionar = document.getElementById('btnAdicionar');
const listaTarefas = document.getElementById('listaTarefas');
const mensagem = document.getElementById('mensagem');

btnAdicionar.addEventListener('click', () => {

    const texto = inputTarefa.value.trim(); 

    if (texto === "") {

        mensagem.textContent = "tarefa vazia";

        mensagem.className = "text-danger fw-bold"; 
    } 

    else {
        
        const novoItem = document.createElement('li');

        novoItem.textContent = texto;

        novoItem.className = "list-group-item"; 

        
        listaTarefas.appendChild(novoItem);

       
        inputTarefa.value = "";

        mensagem.textContent = "tarefa adicionada ";

        mensagem.className = "text-success fw-bold"; 
    }
});