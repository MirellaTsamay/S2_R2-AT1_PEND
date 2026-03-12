const input = document.getElementById('campoNome');
const botao = document.getElementById('btnSaudar');
const mensagem = document.getElementById('mensagem');

botao.addEventListener('click', ()=> {
 
    const nome = input.value;

    mensagem.textContent = "Olá, " + nome + "! Tudo bem?";
});