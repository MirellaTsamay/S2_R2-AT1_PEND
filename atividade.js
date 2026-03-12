const input = document.getElementById('inputItem');
const botao = document.getElementById('btnAdicionar');
const lista = document.getElementById('listaItens');

botao.addEventListener('click', () => {
    
   
    const texto = input.value;

    
    if (texto !== "") {

        const novoItem = document.createElement('li');

        novoItem.textContent = texto; 
        
        novoItem.className = "list-group-item"; 

        lista.appendChild(novoItem);

        input.value = "";
    }
});