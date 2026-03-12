const paragrafo = document.getElementById('meuTexto');
const botao = document.getElementById('btnAlterar');

botao.addEventListener('click', () => {
    
    paragrafo.textContent = "voce mudou o texto hehe";
    
});